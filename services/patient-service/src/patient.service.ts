import { Injectable } from '@nestjs/common';
import { randomUUID } from 'crypto';
import { connect, StringCodec } from 'nats';

const DB:any = { patients: [] };

@Injectable()
export class PatientsService {
  async create(dto:any) {
    // Dedup MRN or NationalID
    const found = DB.patients.find((p:any) => p.mrn===dto.mrn || (dto.national_id && p.national_id===dto.national_id));
    if (found) return found;
    const p = { id: randomUUID(), created_at:new Date().toISOString(), ...dto };
    DB.patients.push(p);
    // Emit NATS event
    try {
      const nc = await connect({ servers: process.env.NATS_URL || 'nats://localhost:4222' });
      const sc = StringCodec();
      nc.publish('patient.created', sc.encode(JSON.stringify({ id: p.id, mrn: p.mrn })));
      await nc.drain();
    } catch (e) { console.error('NATS error', e instanceof Error ? e.message : String(e)); }
    return p;
  }
  async get(id:string) { return DB.patients.find((p:any)=>p.id===id) || null; }
  async getByMrn(mrn:string) { return DB.patients.find((p:any)=>p.mrn===mrn) || null; }
}
