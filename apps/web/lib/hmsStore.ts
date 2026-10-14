export type Patient = {
  id: string;
  mrn: string;
  fullName: string;
  phone: string;
  email: string;
  dob: string;
  gender: "Male" | "Female" | "Other";
  insurance: string;
  createdAt: string;
};

export type Appointment = {
  id: string;
  patientId: string;
  provider: string;
  visitType: "Consultation" | "Follow-up" | "Emergency";
  reason: string;
  scheduledAt: string;
  status: "Scheduled" | "Checked-in" | "Completed" | "No-show";
};

export type ClinicalNote = {
  id: string;
  patientId: string;
  provider: string;
  subjective: string;
  objective: string;
  assessment: string;
  plan: string;
  createdAt: string;
};

export type MedicalOrder = {
  id: string;
  patientId: string;
  orderType: "Lab" | "Imaging" | "Medication";
  code: string;
  description: string;
  priority: "Routine" | "Urgent";
  status: "Ordered" | "In Progress" | "Completed" | "Cancelled";
  createdAt: string;
};

export type Medication = {
  id: string;
  sku: string;
  name: string;
  stock: number;
  reorderLevel: number;
  unitPrice: number;
  updatedAt: string;
};

export type Invoice = {
  id: string;
  patientId: string;
  service: string;
  amount: number;
  status: "Unpaid" | "Paid";
  issuedAt: string;
  dueAt: string;
};

export type HmsData = {
  patients: Patient[];
  appointments: Appointment[];
  notes: ClinicalNote[];
  orders: MedicalOrder[];
  medications: Medication[];
  invoices: Invoice[];
};

type Session = {
  email: string;
  displayName: string;
  signedInAt: string;
};

const DATA_KEY = "hms_sellable_webapp_v1";
const SESSION_KEY = "hms_sellable_session_v1";

const DEMO_EMAIL = "owner@clinicflow.app";
const DEMO_PASSWORD = "SellReady2026!";

const FALLBACK_DATA = createSeedData();

function isBrowser() {
  return typeof window !== "undefined";
}

function uid(prefix: string) {
  return `${prefix}_${Math.random().toString(36).slice(2, 8)}_${Date.now().toString(36)}`;
}

function plusDays(baseDate: Date, days: number) {
  const clone = new Date(baseDate.getTime());
  clone.setDate(clone.getDate() + days);
  return clone.toISOString().slice(0, 10);
}

export function createSeedData(): HmsData {
  const now = new Date();

  const patients: Patient[] = [
    {
      id: "p_alex",
      mrn: "MRN-1001",
      fullName: "Alex Carter",
      phone: "+1 202 555 0101",
      email: "alex.carter@example.com",
      dob: "1988-04-21",
      gender: "Male",
      insurance: "BlueShield Gold",
      createdAt: now.toISOString(),
    },
    {
      id: "p_nadia",
      mrn: "MRN-1002",
      fullName: "Nadia Farouk",
      phone: "+1 202 555 0102",
      email: "nadia.farouk@example.com",
      dob: "1995-09-10",
      gender: "Female",
      insurance: "Aetna Plus",
      createdAt: now.toISOString(),
    },
    {
      id: "p_youssef",
      mrn: "MRN-1003",
      fullName: "Youssef Mahmoud",
      phone: "+1 202 555 0103",
      email: "youssef.mahmoud@example.com",
      dob: "1979-11-02",
      gender: "Male",
      insurance: "Cigna Core",
      createdAt: now.toISOString(),
    },
  ];

  const appointments: Appointment[] = [
    {
      id: uid("apt"),
      patientId: "p_alex",
      provider: "Dr. Maya Smith",
      visitType: "Consultation",
      reason: "Persistent headache",
      scheduledAt: new Date(now.getTime() + 3600 * 1000).toISOString(),
      status: "Scheduled",
    },
    {
      id: uid("apt"),
      patientId: "p_nadia",
      provider: "Dr. Kareem Adel",
      visitType: "Follow-up",
      reason: "Post-op check",
      scheduledAt: new Date(now.getTime() + 5 * 3600 * 1000).toISOString(),
      status: "Checked-in",
    },
  ];

  const notes: ClinicalNote[] = [
    {
      id: uid("note"),
      patientId: "p_youssef",
      provider: "Dr. Rana Omar",
      subjective: "Patient reports lower back pain radiating to left leg.",
      objective: "Tenderness at L4-L5, positive straight leg raise on left.",
      assessment: "Likely lumbar radiculopathy.",
      plan: "MRI lumbar spine and pain management follow-up in one week.",
      createdAt: new Date(now.getTime() - 2 * 3600 * 1000).toISOString(),
    },
  ];

  const orders: MedicalOrder[] = [
    {
      id: uid("ord"),
      patientId: "p_youssef",
      orderType: "Imaging",
      code: "MRI-LSPINE",
      description: "MRI Lumbar Spine without contrast",
      priority: "Urgent",
      status: "In Progress",
      createdAt: now.toISOString(),
    },
    {
      id: uid("ord"),
      patientId: "p_alex",
      orderType: "Lab",
      code: "CBC",
      description: "Complete Blood Count",
      priority: "Routine",
      status: "Ordered",
      createdAt: now.toISOString(),
    },
  ];

  const medications: Medication[] = [
    {
      id: uid("med"),
      sku: "RX-101",
      name: "Amoxicillin 500mg",
      stock: 42,
      reorderLevel: 20,
      unitPrice: 8.5,
      updatedAt: now.toISOString(),
    },
    {
      id: uid("med"),
      sku: "RX-204",
      name: "Metformin 850mg",
      stock: 18,
      reorderLevel: 25,
      unitPrice: 6.2,
      updatedAt: now.toISOString(),
    },
    {
      id: uid("med"),
      sku: "RX-309",
      name: "Atorvastatin 20mg",
      stock: 11,
      reorderLevel: 15,
      unitPrice: 9.75,
      updatedAt: now.toISOString(),
    },
  ];

  const invoices: Invoice[] = [
    {
      id: uid("inv"),
      patientId: "p_nadia",
      service: "Surgery follow-up consultation",
      amount: 95,
      status: "Unpaid",
      issuedAt: now.toISOString(),
      dueAt: plusDays(now, 10),
    },
    {
      id: uid("inv"),
      patientId: "p_alex",
      service: "General consultation",
      amount: 65,
      status: "Paid",
      issuedAt: now.toISOString(),
      dueAt: plusDays(now, 14),
    },
  ];

  return {
    patients,
    appointments,
    notes,
    orders,
    medications,
    invoices,
  };
}

function safeClone<T>(value: T): T {
  return JSON.parse(JSON.stringify(value)) as T;
}

export function loadHmsData(): HmsData {
  if (!isBrowser()) {
    return safeClone(FALLBACK_DATA);
  }

  const raw = window.localStorage.getItem(DATA_KEY);
  if (!raw) {
    const seed = safeClone(FALLBACK_DATA);
    window.localStorage.setItem(DATA_KEY, JSON.stringify(seed));
    return seed;
  }

  try {
    const parsed = JSON.parse(raw) as HmsData;
    return {
      patients: parsed.patients ?? [],
      appointments: parsed.appointments ?? [],
      notes: parsed.notes ?? [],
      orders: parsed.orders ?? [],
      medications: parsed.medications ?? [],
      invoices: parsed.invoices ?? [],
    };
  } catch {
    const seed = safeClone(FALLBACK_DATA);
    window.localStorage.setItem(DATA_KEY, JSON.stringify(seed));
    return seed;
  }
}

export function saveHmsData(next: HmsData) {
  if (!isBrowser()) return;
  window.localStorage.setItem(DATA_KEY, JSON.stringify(next));
}

export function resetHmsData() {
  if (!isBrowser()) return;
  window.localStorage.setItem(DATA_KEY, JSON.stringify(createSeedData()));
}

export function getDemoCredentials() {
  return { email: DEMO_EMAIL, password: DEMO_PASSWORD };
}

export function validateCredentials(email: string, password: string) {
  return email.trim().toLowerCase() === DEMO_EMAIL && password === DEMO_PASSWORD;
}

export function getSession() {
  if (!isBrowser()) return null;
  const raw = window.localStorage.getItem(SESSION_KEY);
  if (!raw) return null;
  try {
    return JSON.parse(raw) as Session;
  } catch {
    return null;
  }
}

export function hasSession() {
  return Boolean(getSession());
}

export function setSession(email: string, displayName: string) {
  if (!isBrowser()) return;
  const session: Session = {
    email,
    displayName,
    signedInAt: new Date().toISOString(),
  };
  window.localStorage.setItem(SESSION_KEY, JSON.stringify(session));
}

export function clearSession() {
  if (!isBrowser()) return;
  window.localStorage.removeItem(SESSION_KEY);
}

export function formatCurrency(value: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 2,
  }).format(value);
}

export function formatDateTime(dateLike: string) {
  const parsed = new Date(dateLike);
  return parsed.toLocaleString();
}

export function buildMrn(existingCount: number) {
  return `MRN-${(existingCount + 1001).toString().padStart(4, "0")}`;
}

export function buildId(prefix: string) {
  return uid(prefix);
}
