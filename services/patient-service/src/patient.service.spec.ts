import { PatientsService } from './patient.service';
import { connect } from 'nats';

jest.mock('nats', () => ({
  connect: jest.fn().mockResolvedValue({ publish: jest.fn(), drain: jest.fn() }),
  StringCodec: () => ({ encode: (value: string) => Buffer.from(value) }),
}));

describe('PatientsService', () => {
  it('reuses the existing patient when the MRN matches', async () => {
    const svc = new PatientsService();
    const first = await svc.create({ mrn: 'TEST-MRN-1' });
    const duplicate = await svc.create({ mrn: 'TEST-MRN-1' });
    expect(duplicate.id).toBe(first.id);
  });

  it('deduplicates a national ID even when a different MRN is submitted', async () => {
    const svc = new PatientsService();
    const first = await svc.create({ mrn: 'TEST-MRN-2', national_id: 'SYNTHETIC-ID-2' });
    const duplicate = await svc.create({ mrn: 'TEST-MRN-3', national_id: 'SYNTHETIC-ID-2' });
    expect(duplicate.id).toBe(first.id);
  });

  it('stores distinct patients and makes them retrievable by ID and MRN', async () => {
    const svc = new PatientsService();
    const first = await svc.create({ mrn: 'TEST-MRN-4' });
    const second = await svc.create({ mrn: 'TEST-MRN-5' });
    expect(first.id).not.toBe(second.id);
    expect(await svc.get(first.id)).toEqual(first);
    expect(await svc.getByMrn(second.mrn)).toEqual(second);
    expect(await svc.get('missing-patient')).toBeNull();
    expect(connect).toHaveBeenCalled();
  });
});
