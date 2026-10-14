-- Fictional development data only; never import real patient data here.
INSERT INTO patients (mrn, national_id, first_name, last_name, gender, birth_date, phone)
VALUES ('DEMO-MRN-0001', NULL, 'Example', 'Patient', 'male', '1998-01-01', '+1 202 555 0100')
ON CONFLICT DO NOTHING;

INSERT INTO medications (rx_code, name, form, strength, stock, expiry_date)
VALUES ('DEMO-RX123', 'Paracetamol', 'tablet', '500mg', 100, '2026-12-31')
ON CONFLICT DO NOTHING;
