import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import AppShell from "../components/AppShell";
import RequireAuth from "../components/RequireAuth";
import { HmsData, formatCurrency, loadHmsData, resetHmsData, saveHmsData } from "../lib/hmsStore";

function todayIsoDate() {
  return new Date().toISOString().slice(0, 10);
}

export default function DashboardPage() {
  const [data, setData] = useState<HmsData | null>(null);

  useEffect(() => {
    setData(loadHmsData());
  }, []);

  const metrics = useMemo(() => {
    if (!data) {
      return {
        patients: 0,
        appointmentsToday: 0,
        openInvoices: 0,
        unpaidAmount: 0,
        lowStock: 0,
      };
    }

    const today = todayIsoDate();
    const appointmentsToday = data.appointments.filter((item) =>
      item.scheduledAt.slice(0, 10).startsWith(today),
    ).length;

    const unpaid = data.invoices.filter((inv) => inv.status === "Unpaid");
    const unpaidAmount = unpaid.reduce((sum, inv) => sum + inv.amount, 0);
    const lowStock = data.medications.filter((med) => med.stock <= med.reorderLevel).length;

    return {
      patients: data.patients.length,
      appointmentsToday,
      openInvoices: unpaid.length,
      unpaidAmount,
      lowStock,
    };
  }, [data]);

  const runReset = () => {
    resetHmsData();
    const refreshed = loadHmsData();
    saveHmsData(refreshed);
    setData(refreshed);
  };

  return (
    <RequireAuth>
      <AppShell
        title="Business Overview"
        subtitle="This is the demo control center for clinic operations and revenue visibility."
      >
        <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-5">
          <article className="kpi-card reveal-up">
            <p className="micro-label">Patients</p>
            <p className="kpi-value">{metrics.patients}</p>
          </article>
          <article className="kpi-card reveal-up">
            <p className="micro-label">Appointments Today</p>
            <p className="kpi-value">{metrics.appointmentsToday}</p>
          </article>
          <article className="kpi-card reveal-up">
            <p className="micro-label">Open Invoices</p>
            <p className="kpi-value">{metrics.openInvoices}</p>
          </article>
          <article className="kpi-card reveal-up">
            <p className="micro-label">Unpaid Value</p>
            <p className="kpi-value">{formatCurrency(metrics.unpaidAmount)}</p>
          </article>
          <article className="kpi-card reveal-up">
            <p className="micro-label">Low Stock Alerts</p>
            <p className="kpi-value">{metrics.lowStock}</p>
          </article>
        </div>

        <div className="grid gap-4 lg:grid-cols-[1.1fr,0.9fr]">
          <section className="panel border-soft p-5">
            <p className="micro-label">Quick Actions</p>
            <h3 className="brand-head mt-1 text-2xl">Run the full workflow in minutes</h3>
            <div className="mt-4 grid gap-2 md:grid-cols-2">
              <Link href="/registration" className="btn-outline text-center">
                Register Patient
              </Link>
              <Link href="/appointments" className="btn-outline text-center">
                Book Appointment
              </Link>
              <Link href="/orders" className="btn-outline text-center">
                Place Order
              </Link>
              <Link href="/billing" className="btn-outline text-center">
                Issue Invoice
              </Link>
            </div>
            <button type="button" onClick={runReset} className="btn-primary mt-4">
              Reset Demo Data
            </button>
          </section>

          <section className="panel border-soft p-5">
            <p className="micro-label">Sales Positioning</p>
            <h3 className="brand-head mt-1 text-2xl">Why buyers say yes</h3>
            <ul className="mt-3 space-y-2 text-sm text-slate-700">
              <li>- One platform for front desk, clinicians, pharmacy, and finance.</li>
              <li>- Fast onboarding with clear workflows and low training overhead.</li>
              <li>- Ready for deployment in self-hosted or cloud clinic environments.</li>
            </ul>
          </section>
        </div>
      </AppShell>
    </RequireAuth>
  );
}
