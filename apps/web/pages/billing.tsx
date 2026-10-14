import { FormEvent, useEffect, useMemo, useState } from "react";
import AppShell from "../components/AppShell";
import RequireAuth from "../components/RequireAuth";
import { HmsData, Invoice, buildId, formatCurrency, loadHmsData, saveHmsData } from "../lib/hmsStore";

type InvoiceForm = {
  patientId: string;
  service: string;
  amount: string;
  dueAt: string;
};

const blankForm: InvoiceForm = {
  patientId: "",
  service: "",
  amount: "",
  dueAt: "",
};

function dueInDays(days: number) {
  const current = new Date();
  current.setDate(current.getDate() + days);
  return current.toISOString().slice(0, 10);
}

export default function BillingPage() {
  const [data, setData] = useState<HmsData | null>(null);
  const [form, setForm] = useState<InvoiceForm>(blankForm);
  const [message, setMessage] = useState("");

  useEffect(() => {
    const loaded = loadHmsData();
    setData(loaded);
    if (loaded.patients[0]) {
      setForm((prev) => ({
        ...prev,
        patientId: loaded.patients[0].id,
        dueAt: dueInDays(14),
      }));
    }
  }, []);

  const invoices = useMemo(() => {
    if (!data) return [];
    return data.invoices.map((invoice) => ({
      ...invoice,
      patientName:
        data.patients.find((patient) => patient.id === invoice.patientId)?.fullName ?? "Unknown",
    }));
  }, [data]);

  const totals = useMemo(() => {
    if (!data) {
      return { unpaidCount: 0, unpaidValue: 0, paidValue: 0 };
    }

    const unpaid = data.invoices.filter((invoice) => invoice.status === "Unpaid");
    const paid = data.invoices.filter((invoice) => invoice.status === "Paid");
    return {
      unpaidCount: unpaid.length,
      unpaidValue: unpaid.reduce((sum, invoice) => sum + invoice.amount, 0),
      paidValue: paid.reduce((sum, invoice) => sum + invoice.amount, 0),
    };
  }, [data]);

  const createInvoice = (event: FormEvent) => {
    event.preventDefault();
    if (!data) return;
    setMessage("");

    const amount = Number(form.amount);
    if (!form.patientId || !form.service.trim() || Number.isNaN(amount) || amount <= 0) {
      setMessage("Patient, service, and a valid amount are required.");
      return;
    }

    const nextInvoice: Invoice = {
      id: buildId("inv"),
      patientId: form.patientId,
      service: form.service.trim(),
      amount,
      status: "Unpaid",
      issuedAt: new Date().toISOString(),
      dueAt: form.dueAt || dueInDays(14),
    };

    const nextData: HmsData = {
      ...data,
      invoices: [nextInvoice, ...data.invoices],
    };
    saveHmsData(nextData);
    setData(nextData);
    setForm((prev) => ({
      ...prev,
      service: "",
      amount: "",
      dueAt: dueInDays(14),
    }));
    setMessage("Invoice created.");
  };

  const markPaid = (invoiceId: string) => {
    if (!data) return;
    const nextData: HmsData = {
      ...data,
      invoices: data.invoices.map((invoice) =>
        invoice.id === invoiceId ? { ...invoice, status: "Paid" } : invoice,
      ),
    };
    saveHmsData(nextData);
    setData(nextData);
  };

  return (
    <RequireAuth>
      <AppShell
        title="Billing and Revenue"
        subtitle="Issue charges, follow unpaid balances, and show clinics the business value of the platform."
      >
        <div className="grid gap-3 md:grid-cols-3">
          <article className="kpi-card reveal-up">
            <p className="micro-label">Unpaid Invoices</p>
            <p className="kpi-value">{totals.unpaidCount}</p>
          </article>
          <article className="kpi-card reveal-up">
            <p className="micro-label">Outstanding Value</p>
            <p className="kpi-value">{formatCurrency(totals.unpaidValue)}</p>
          </article>
          <article className="kpi-card reveal-up">
            <p className="micro-label">Collected Revenue</p>
            <p className="kpi-value">{formatCurrency(totals.paidValue)}</p>
          </article>
        </div>

        <div className="grid gap-4 lg:grid-cols-[0.95fr,1.05fr]">
          <section className="panel border-soft p-5">
            <p className="micro-label">Charge Capture</p>
            <h3 className="brand-head mt-1 text-2xl">Create invoice</h3>

            <form onSubmit={createInvoice} className="mt-4 grid gap-3">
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
                value={form.service}
                onChange={(e) => setForm({ ...form, service: e.target.value })}
                placeholder="Service or procedure"
              />
              <div className="grid gap-3 sm:grid-cols-2">
                <input
                  className="input"
                  type="number"
                  step="0.01"
                  value={form.amount}
                  onChange={(e) => setForm({ ...form, amount: e.target.value })}
                  placeholder="Amount"
                />
                <input
                  className="input"
                  type="date"
                  value={form.dueAt}
                  onChange={(e) => setForm({ ...form, dueAt: e.target.value })}
                />
              </div>
              <button type="submit" className="btn-primary">
                Add invoice
              </button>
            </form>
            {message ? <p className="mt-3 text-sm font-semibold text-slate-700">{message}</p> : null}
          </section>

          <section className="panel border-soft p-5">
            <p className="micro-label">Accounts Receivable</p>
            <h3 className="brand-head mt-1 text-2xl">Invoices and payment status</h3>

            <div className="table-shell mt-4">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Patient</th>
                    <th>Service</th>
                    <th>Amount</th>
                    <th>Status</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {invoices.map((invoice) => (
                    <tr key={invoice.id}>
                      <td>{invoice.patientName}</td>
                      <td>{invoice.service}</td>
                      <td>{formatCurrency(invoice.amount)}</td>
                      <td>
                        <span
                          className={`status-pill ${
                            invoice.status === "Paid" ? "status-paid" : "status-unpaid"
                          }`}
                        >
                          {invoice.status}
                        </span>
                      </td>
                      <td>
                        {invoice.status === "Paid" ? (
                          <span className="text-sm text-slate-500">Settled</span>
                        ) : (
                          <button
                            type="button"
                            className="btn-outline"
                            onClick={() => markPaid(invoice.id)}
                          >
                            Mark paid
                          </button>
                        )}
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
