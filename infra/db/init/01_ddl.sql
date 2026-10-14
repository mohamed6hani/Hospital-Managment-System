-- Simplified FHIR-aligned tables (MVP)
CREATE TABLE IF NOT EXISTS patients (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  mrn TEXT UNIQUE NOT NULL,
  national_id TEXT UNIQUE,
  first_name TEXT,
  last_name TEXT,
  gender TEXT,
  birth_date DATE,
  phone TEXT,
  email TEXT,
  address JSONB,
  insurance JSONB,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE IF NOT EXISTS encounters (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  patient_id UUID REFERENCES patients(id) ON DELETE CASCADE,
  type TEXT, -- outpatient, inpatient, emergency
  start_time TIMESTAMPTZ,
  end_time TIMESTAMPTZ,
  status TEXT,
  reason TEXT,
  vitals JSONB, -- aligns with FHIR Observation
  notes JSONB,  -- SOAP structure {S,O,A,P}
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE IF NOT EXISTS orders (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  patient_id UUID REFERENCES patients(id) ON DELETE CASCADE,
  encounter_id UUID REFERENCES encounters(id) ON DELETE SET NULL,
  order_type TEXT, -- lab|imaging|medication
  code TEXT,       -- LOINC/SNOMED/CPT where applicable
  details JSONB,
  status TEXT,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE IF NOT EXISTS lab_results (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  order_id UUID REFERENCES orders(id) ON DELETE CASCADE,
  specimen_barcode TEXT,
  result JSONB,
  verified_by TEXT,
  verified_at TIMESTAMPTZ
);

CREATE TABLE IF NOT EXISTS medications (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  rx_code TEXT, -- RxNorm
  name TEXT,
  form TEXT,
  strength TEXT,
  stock INT DEFAULT 0,
  expiry_date DATE,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE IF NOT EXISTS dispenses (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  order_id UUID REFERENCES orders(id) ON DELETE SET NULL,
  medication_id UUID REFERENCES medications(id) ON DELETE SET NULL,
  quantity INT,
  dispensed_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE IF NOT EXISTS charges (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  patient_id UUID REFERENCES patients(id) ON DELETE CASCADE,
  encounter_id UUID REFERENCES encounters(id) ON DELETE SET NULL,
  code TEXT, -- ICD-10/ACHI/CPT
  amount NUMERIC(12,2),
  description TEXT,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Audit
CREATE TABLE IF NOT EXISTS audit_events (
  id BIGSERIAL PRIMARY KEY,
  service TEXT,
  user_id TEXT,
  action TEXT,
  resource TEXT,
  resource_id TEXT,
  timestamp TIMESTAMPTZ DEFAULT now(),
  attrs JSONB
);
