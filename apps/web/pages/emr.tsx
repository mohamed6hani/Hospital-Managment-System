import { FormEvent, useEffect, useMemo, useState } from "react";
import AppShell from "../components/AppShell";
import RequireAuth from "../components/RequireAuth";
import { ClinicalNote, HmsData, buildId, loadHmsData, saveHmsData } from "../lib/hmsStore";

type NoteForm = {
  patientId: string;
  provider: string;
  subjective: string;
  objective: string;
  assessment: string;
  plan: string;
};

const blankForm: NoteForm = {
  patientId: "",
  provider: "Dr. Rana Omar",
  subjective: "",
  objective: "",
  assessment: "",
  plan: "",
};

export default function EmrPage() {
  const [data, setData] = useState<HmsData | null>(null);
  const [form, setForm] = useState<NoteForm>(blankForm);
  const [message, setMessage] = useState("");

  useEffect(() => {
    const loaded = loadHmsData();
    setData(loaded);
    if (loaded.patients[0]) {
      setForm((prev) => ({ ...prev, patientId: loaded.patients[0].id }));
    }
  }, []);

  const notes = useMemo(() => {
    if (!data) return [];
    return data.notes.map((note) => ({
      ...note,
      patientName: data.patients.find((patient) => patient.id === note.patientId)?.fullName ?? "Unknown",
    }));
  }, [data]);

  const saveNote = (event: FormEvent) => {
    event.preventDefault();
    if (!data) return;
    setMessage("");

    if (!form.patientId || !form.subjective.trim() || !form.assessment.trim()) {
      setMessage("Patient, subjective, and assessment fields are required.");
      return;
    }

    const nextNote: ClinicalNote = {
      id: buildId("note"),
      patientId: form.patientId,
      provider: form.provider.trim() || "Unassigned provider",
      subjective: form.subjective.trim(),
      objective: form.objective.trim(),
      assessment: form.assessment.trim(),
      plan: form.plan.trim(),
      createdAt: new Date().toISOString(),
    };

    const nextData: HmsData = {
      ...data,
      notes: [nextNote, ...data.notes],
    };
    saveHmsData(nextData);
    setData(nextData);
    setForm((prev) => ({ ...prev, subjective: "", objective: "", assessment: "", plan: "" }));
    setMessage("Clinical note saved.");
  };

  return (
    <RequireAuth>
      <AppShell
        title="EMR Notes"
        subtitle="Capture SOAP notes with a clinician-friendly structure and persistent history."
      >
        <div className="grid gap-4 lg:grid-cols-[0.95fr,1.05fr]">
          <section className="panel border-soft p-5">
            <p className="micro-label">SOAP Entry</p>
            <h3 className="brand-head mt-1 text-2xl">Write clinical note</h3>

            <form onSubmit={saveNote} className="mt-4 grid gap-3">
              <select
                className="input"
                value={form.patientId}
                onChange={(e) => setForm({ ...form, patientId: e.target.value })}
              >
                {(data?.patients ?? []).map((patient) => (
                  <option key={patient.id} value={patient.id}>
                    {patient.fullName} ({patient.mrn})
                  </option>
                ))}
              </select>
              <input
                className="input"
                value={form.provider}
                onChange={(e) => setForm({ ...form, provider: e.target.value })}
                placeholder="Provider name"
              />
              <textarea
                className="input min-h-24"
                value={form.subjective}
                onChange={(e) => setForm({ ...form, subjective: e.target.value })}
                placeholder="S: Subjective"
              />
              <textarea
                className="input min-h-24"
                value={form.objective}
                onChange={(e) => setForm({ ...form, objective: e.target.value })}
                placeholder="O: Objective"
              />
              <textarea
                className="input min-h-24"
                value={form.assessment}
                onChange={(e) => setForm({ ...form, assessment: e.target.value })}
                placeholder="A: Assessment"
              />
              <textarea
                className="input min-h-24"
                value={form.plan}
                onChange={(e) => setForm({ ...form, plan: e.target.value })}
                placeholder="P: Plan"
              />
              <button type="submit" className="btn-primary">
                Save note
              </button>
            </form>
            {message ? <p className="mt-3 text-sm font-semibold text-slate-700">{message}</p> : null}
          </section>

          <section className="panel border-soft p-5">
            <p className="micro-label">Clinical Timeline</p>
            <h3 className="brand-head mt-1 text-2xl">Recent notes</h3>
            <div className="mt-4 space-y-3">
              {notes.map((note) => (
                <article key={note.id} className="kpi-card">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="font-semibold text-slate-900">{note.patientName}</p>
                    <p className="text-xs text-slate-600">{new Date(note.createdAt).toLocaleString()}</p>
                  </div>
                  <p className="mt-2 text-xs uppercase tracking-[0.08em] text-slate-500">Assessment</p>
                  <p className="text-sm text-slate-700">{note.assessment}</p>
                  <p className="mt-2 text-xs uppercase tracking-[0.08em] text-slate-500">Plan</p>
                  <p className="text-sm text-slate-700">{note.plan || "No plan entered."}</p>
                </article>
              ))}
            </div>
          </section>
        </div>
      </AppShell>
    </RequireAuth>
  );
}
