import { FormEvent, useEffect, useMemo, useState } from "react";
import AppShell from "../components/AppShell";
import RequireAuth from "../components/RequireAuth";
import { HmsData, Patient, buildId, buildMrn, loadHmsData, saveHmsData } from "../lib/hmsStore";

type PatientForm = {
  fullName: string;
  phone: string;
  email: string;
  dob: string;
  gender: "Male" | "Female" | "Other";
  insurance: string;
};

const emptyForm: PatientForm = {
  fullName: "",
  phone: "",
  email: "",
  dob: "",
  gender: "Male",
  insurance: "",
};

export default function RegistrationPage() {
  const [data, setData] = useState<HmsData | null>(null);
  const [search, setSearch] = useState("");
  const [form, setForm] = useState<PatientForm>(emptyForm);
  const [message, setMessage] = useState("");

  useEffect(() => {
    setData(loadHmsData());
  }, []);

  const rows = useMemo(() => {
    if (!data) return [];
    const term = search.trim().toLowerCase();
    if (!term) return data.patients;
    return data.patients.filter((patient) => {
      return (
        patient.fullName.toLowerCase().includes(term) ||
        patient.mrn.toLowerCase().includes(term) ||
        patient.phone.toLowerCase().includes(term)
      );
    });
  }, [data, search]);

  const onSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (!data) return;
    setMessage("");

    if (!form.fullName.trim() || !form.phone.trim()) {
      setMessage("Full name and phone are required.");
      return;
    }

    const nextPatient: Patient = {
      id: buildId("p"),
      mrn: buildMrn(data.patients.length),
      fullName: form.fullName.trim(),
      phone: form.phone.trim(),
      email: form.email.trim(),
      dob: form.dob,
      gender: form.gender,
      insurance: form.insurance.trim() || "Self-pay",
      createdAt: new Date().toISOString(),
    };

    const nextData: HmsData = {
      ...data,
      patients: [nextPatient, ...data.patients],
    };
    saveHmsData(nextData);
    setData(nextData);
    setForm(emptyForm);
    setMessage(`Patient ${nextPatient.fullName} added successfully.`);
  };

  return (
    <RequireAuth>
      <AppShell
        title="Patient Registration"
        subtitle="Onboard patients quickly with a structured profile and immediate MRN creation."
      >
        <div className="grid gap-4 lg:grid-cols-[0.95fr,1.05fr]">
          <section className="panel border-soft p-5">
            <p className="micro-label">New Patient</p>
            <h3 className="brand-head mt-1 text-2xl">Create profile</h3>

            <form onSubmit={onSubmit} className="mt-4 grid gap-3">
              <input
                className="input"
                placeholder="Full name"
                value={form.fullName}
                onChange={(e) => setForm({ ...form, fullName: e.target.value })}
              />
              <div className="grid gap-3 sm:grid-cols-2">
                <input
                  className="input"
                  placeholder="Phone"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                />
                <input
                  className="input"
                  placeholder="Email"
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                />
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                <input
                  className="input"
                  type="date"
                  value={form.dob}
                  onChange={(e) => setForm({ ...form, dob: e.target.value })}
                />
                <select
                  className="input"
                  value={form.gender}
                  onChange={(e) => setForm({ ...form, gender: e.target.value as PatientForm["gender"] })}
                >
                  <option>Male</option>
                  <option>Female</option>
                  <option>Other</option>
                </select>
              </div>
              <input
                className="input"
                placeholder="Insurance plan"
                value={form.insurance}
                onChange={(e) => setForm({ ...form, insurance: e.target.value })}
              />
              <button type="submit" className="btn-primary">
                Save patient
              </button>
            </form>

            {message ? <p className="mt-3 text-sm font-semibold text-slate-700">{message}</p> : null}
          </section>

          <section className="panel border-soft p-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="micro-label">Patient Directory</p>
                <h3 className="brand-head mt-1 text-2xl">Search and verify records</h3>
              </div>
              <input
                className="input max-w-xs"
                placeholder="Search by name, MRN, phone"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>

            <div className="table-shell mt-4">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>MRN</th>
                    <th>Patient</th>
                    <th>Phone</th>
                    <th>Insurance</th>
                    <th>Created</th>
                  </tr>
                </thead>
                <tbody>
                  {rows.map((patient) => (
                    <tr key={patient.id}>
                      <td>{patient.mrn}</td>
                      <td>{patient.fullName}</td>
                      <td>{patient.phone}</td>
                      <td>{patient.insurance}</td>
                      <td>{new Date(patient.createdAt).toLocaleDateString()}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </div>
      </AppShell>
    </RequireAuth>
  );
}
