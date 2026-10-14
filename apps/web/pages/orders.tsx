import { FormEvent, useEffect, useMemo, useState } from "react";
import AppShell from "../components/AppShell";
import RequireAuth from "../components/RequireAuth";
import { HmsData, MedicalOrder, buildId, loadHmsData, saveHmsData } from "../lib/hmsStore";

type OrderForm = {
  patientId: string;
  orderType: MedicalOrder["orderType"];
  code: string;
  description: string;
  priority: MedicalOrder["priority"];
};

const initialForm: OrderForm = {
  patientId: "",
  orderType: "Lab",
  code: "",
  description: "",
  priority: "Routine",
};

export default function OrdersPage() {
  const [data, setData] = useState<HmsData | null>(null);
  const [form, setForm] = useState<OrderForm>(initialForm);
  const [message, setMessage] = useState("");

  useEffect(() => {
    const loaded = loadHmsData();
    setData(loaded);
    if (loaded.patients[0]) {
      setForm((prev) => ({ ...prev, patientId: loaded.patients[0].id }));
    }
  }, []);

  const rows = useMemo(() => {
    if (!data) return [];
    return data.orders.map((order) => ({
      ...order,
      patientName: data.patients.find((patient) => patient.id === order.patientId)?.fullName ?? "Unknown",
    }));
  }, [data]);

  const placeOrder = (event: FormEvent) => {
    event.preventDefault();
    if (!data) return;
    setMessage("");

    if (!form.patientId || !form.code.trim() || !form.description.trim()) {
      setMessage("Patient, order code, and description are required.");
      return;
    }

    const nextOrder: MedicalOrder = {
      id: buildId("ord"),
      patientId: form.patientId,
      orderType: form.orderType,
      code: form.code.trim().toUpperCase(),
      description: form.description.trim(),
      priority: form.priority,
      status: "Ordered",
      createdAt: new Date().toISOString(),
    };

    const nextData: HmsData = {
      ...data,
      orders: [nextOrder, ...data.orders],
    };
    saveHmsData(nextData);
    setData(nextData);
    setForm((prev) => ({ ...prev, code: "", description: "" }));
    setMessage("Order placed.");
  };

  const setStatus = (orderId: string, status: MedicalOrder["status"]) => {
    if (!data) return;
    const nextData: HmsData = {
      ...data,
      orders: data.orders.map((order) => (order.id === orderId ? { ...order, status } : order)),
    };
    saveHmsData(nextData);
    setData(nextData);
  };

  return (
    <RequireAuth>
      <AppShell
        title="Orders Center"
        subtitle="Manage lab, imaging, and medication requests with priority and status tracking."
      >
        <div className="grid gap-4 lg:grid-cols-[0.95fr,1.05fr]">
          <section className="panel border-soft p-5">
            <p className="micro-label">Order Entry</p>
            <h3 className="brand-head mt-1 text-2xl">Create medical order</h3>

            <form onSubmit={placeOrder} className="mt-4 grid gap-3">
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
                <select
                  className="input"
                  value={form.orderType}
                  onChange={(e) =>
                    setForm({ ...form, orderType: e.target.value as MedicalOrder["orderType"] })
                  }
                >
                  <option>Lab</option>
                  <option>Imaging</option>
                  <option>Medication</option>
                </select>

                <select
                  className="input"
                  value={form.priority}
                  onChange={(e) =>
                    setForm({ ...form, priority: e.target.value as MedicalOrder["priority"] })
                  }
                >
                  <option>Routine</option>
                  <option>Urgent</option>
                </select>
              </div>

              <input
                className="input"
                value={form.code}
                onChange={(e) => setForm({ ...form, code: e.target.value })}
                placeholder="Code (LOINC/SNOMED/RxNorm)"
              />
              <textarea
                className="input min-h-20"
                value={form.description}
                onChange={(e) => setForm({ ...form, description: e.target.value })}
                placeholder="Clinical description"
              />
              <button type="submit" className="btn-primary">
                Place order
              </button>
            </form>
            {message ? <p className="mt-3 text-sm font-semibold text-slate-700">{message}</p> : null}
          </section>

          <section className="panel border-soft p-5">
            <p className="micro-label">Order Board</p>
            <h3 className="brand-head mt-1 text-2xl">Track execution progress</h3>

            <div className="table-shell mt-4">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Patient</th>
                    <th>Type</th>
                    <th>Code</th>
                    <th>Priority</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {rows.map((order) => (
                    <tr key={order.id}>
                      <td>{order.patientName}</td>
                      <td>{order.orderType}</td>
                      <td>{order.code}</td>
                      <td>
                        <span className={`status-pill ${order.priority === "Urgent" ? "status-urgent" : "status-progress"}`}>
                          {order.priority}
                        </span>
                      </td>
                      <td>
                        <select
                          className="input"
                          value={order.status}
                          onChange={(e) => setStatus(order.id, e.target.value as MedicalOrder["status"])}
                        >
                          <option>Ordered</option>
                          <option>In Progress</option>
                          <option>Completed</option>
                          <option>Cancelled</option>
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
