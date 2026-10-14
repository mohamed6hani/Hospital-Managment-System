import { FormEvent, useEffect, useMemo, useState } from "react";
import AppShell from "../components/AppShell";
import RequireAuth from "../components/RequireAuth";
import { Appointment, HmsData, buildId, loadHmsData, saveHmsData } from "../lib/hmsStore";

type AppointmentForm = {
  patientId: string;
  provider: string;
  visitType: Appointment["visitType"];
  reason: string;
  scheduledAt: string;
};

const defaultForm: AppointmentForm = {
  patientId: "",
  provider: "Dr. Maya Smith",
  visitType: "Consultation",
  reason: "",
  scheduledAt: "",
};

export default function AppointmentsPage() {
  const [data, setData] = useState<HmsData | null>(null);
  const [form, setForm] = useState<AppointmentForm>(defaultForm);
  const [message, setMessage] = useState("");

  useEffect(() => {
    const loaded = loadHmsData();
    setData(loaded);
    if (loaded.patients[0]) {
      setForm((prev) => ({ ...prev, patientId: loaded.patients[0].id }));
    }
  }, []);

  const enriched = useMemo(() => {
    if (!data) return [];
    return data.appointments.map((appointment) => ({
      ...appointment,
      patientName:
        data.patients.find((patient) => patient.id === appointment.patientId)?.fullName ?? "Unknown",
    }));
  }, [data]);

  const bookAppointment = (event: FormEvent) => {
    event.preventDefault();
    if (!data) return;
    setMessage("");

    if (!form.patientId || !form.reason.trim() || !form.scheduledAt) {
      setMessage("Patient, reason, and schedule time are required.");
      return;
    }

    const nextAppointment: Appointment = {
      id: buildId("apt"),
      patientId: form.patientId,
      provider: form.provider,
      visitType: form.visitType,
      reason: form.reason.trim(),
      scheduledAt: form.scheduledAt,
      status: "Scheduled",
    };

    const nextData: HmsData = {
      ...data,
      appointments: [nextAppointment, ...data.appointments],
    };
    saveHmsData(nextData);
    setData(nextData);
    setForm((prev) => ({ ...prev, reason: "", scheduledAt: "" }));
    setMessage("Appointment created successfully.");
  };

  const setStatus = (appointmentId: string, status: Appointment["status"]) => {
    if (!data) return;
    const nextData: HmsData = {
      ...data,
      appointments: data.appointments.map((item) =>
        item.id === appointmentId ? { ...item, status } : item,
      ),
    };
    saveHmsData(nextData);
    setData(nextData);
  };

  return (
    <RequireAuth>
      <AppShell
        title="Appointment Management"
        subtitle="Schedule visits, coordinate providers, and keep patient flow under control."
      >
        <div className="grid gap-4 lg:grid-cols-[0.95fr,1.05fr]">
          <section className="panel border-soft p-5">
            <p className="micro-label">Book Visit</p>
            <h3 className="brand-head mt-1 text-2xl">Create an appointment</h3>

            <form onSubmit={bookAppointment} className="mt-4 grid gap-3">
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
              <div className="grid gap-3 sm:grid-cols-2">
                <input
                  className="input"
                  value={form.provider}
                  onChange={(e) => setForm({ ...form, provider: e.target.value })}
                  placeholder="Provider"
                />
                <select
                  className="input"
                  value={form.visitType}
                  onChange={(e) =>
                    setForm({ ...form, visitType: e.target.value as Appointment["visitType"] })
                  }
                >
                  <option>Consultation</option>
                  <option>Follow-up</option>
                  <option>Emergency</option>
                </select>
              </div>
              <input
                className="input"
                value={form.reason}
                onChange={(e) => setForm({ ...form, reason: e.target.value })}
                placeholder="Visit reason"
              />
              <input
                className="input"
                type="datetime-local"
                value={form.scheduledAt}
                onChange={(e) => setForm({ ...form, scheduledAt: e.target.value })}
              />
              <button type="submit" className="btn-primary">
                Book appointment
              </button>
            </form>
            {message ? <p className="mt-3 text-sm font-semibold text-slate-700">{message}</p> : null}
          </section>

          <section className="panel border-soft p-5">
            <p className="micro-label">Queue</p>
            <h3 className="brand-head mt-1 text-2xl">Daily schedule and status</h3>

            <div className="table-shell mt-4">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Patient</th>
                    <th>Provider</th>
                    <th>Time</th>
                    <th>Type</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {enriched.map((appointment) => (
                    <tr key={appointment.id}>
                      <td>{appointment.patientName}</td>
                      <td>{appointment.provider}</td>
                      <td>{new Date(appointment.scheduledAt).toLocaleString()}</td>
                      <td>{appointment.visitType}</td>
                      <td>
                        <select
                          className="input"
                          value={appointment.status}
                          onChange={(e) =>
                            setStatus(appointment.id, e.target.value as Appointment["status"])
                          }
                        >
                          <option>Scheduled</option>
                          <option>Checked-in</option>
                          <option>Completed</option>
                          <option>No-show</option>
                        </select>
                      </td>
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
