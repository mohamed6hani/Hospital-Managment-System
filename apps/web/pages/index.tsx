import Link from "next/link";
import ThemeToggle from "../components/ThemeToggle";

const featureCards = [
  {
    title: "Front Desk in Minutes",
    copy: "Register patients, create appointments, and reduce queue friction with an operator-friendly workflow.",
  },
  {
    title: "Clinician-Ready Notes",
    copy: "Capture SOAP notes, track orders, and keep treatment context linked to each patient journey.",
  },
  {
    title: "Revenue Control",
    copy: "Issue invoices, track unpaid balances, and keep billing visibility in the same system your team already uses.",
  },
];

const pricing = [
  {
    name: "Starter",
    price: "$149/mo",
    desc: "For solo clinics and pilot launches.",
    bullets: ["1 location", "5 staff accounts", "Core patient + billing flows"],
  },
  {
    name: "Growth",
    price: "$399/mo",
    desc: "For scaling clinics with multi-role teams.",
    bullets: ["3 locations", "25 staff accounts", "Orders + pharmacy + KPI dashboard"],
  },
  {
    name: "Enterprise",
    price: "Custom",
    desc: "For hospital groups and advanced integrations.",
    bullets: ["Unlimited locations", "Advanced integrations concept", "Dedicated onboarding"],
  },
];

export default function Home() {
  return (
    <div className="app-background min-h-screen text-slate-900">
      <header className="viewport-frame panel border-soft mt-4 flex w-full items-center justify-between px-4 py-4 md:px-6">
        <div className="min-w-0">
          <p className="micro-label">ClinicFlow Pro</p>
          <h1 className="brand-head text-2xl">Hospital Operations Demo</h1>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <ThemeToggle />
          <Link href="/login" className="btn-outline">
            Client Demo
          </Link>
          <Link href="/app" className="btn-primary">
            Open App
          </Link>
        </div>
      </header>

      <main className="viewport-frame w-full space-y-6 pb-10 pt-6">
        <section className="hero-panel panel border-soft reveal-up overflow-hidden p-6 md:p-8">
          <div className="grid gap-7 md:grid-cols-[1.2fr,0.8fr] md:items-center">
            <div className="min-w-0">
              <p className="micro-label">Hospital Management Prototype</p>
              <h2 className="brand-head mt-2 text-4xl leading-tight md:text-5xl">
                Explore the workflow of a modern clinic.
              </h2>
              <p className="mt-4 max-w-2xl text-base text-slate-700">
                ClinicFlow Pro demonstrates registration, appointments, EMR notes, orders,
                pharmacy, and billing. The browser demo uses fictional data stored
                locally in your browser; it is intended for product walkthroughs.
              </p>
              <div className="mt-5 flex flex-wrap gap-3">
                <Link href="/login" className="btn-primary">
                  Start Guided Demo
                </Link>
                <a href="#pricing" className="btn-outline">
                  View Pricing
                </a>
              </div>
            </div>

            <div className="grid min-w-0 gap-3">
              <div className="kpi-card">
                <p className="micro-label">Deployment</p>
                <p className="kpi-value">Web + Docker Ready</p>
                <p className="text-sm text-slate-600">Fast local deployment and cloud path.</p>
              </div>
              <div className="kpi-card">
                <p className="micro-label">Core Workflows</p>
                <p className="kpi-value">6 Integrated Modules</p>
                <p className="text-sm text-slate-600">
                  Front desk, clinician, pharmacy, and billing in one UI.
                </p>
              </div>
              <div className="kpi-card">
                <p className="micro-label">Business Positioning</p>
                <p className="kpi-value">SaaS Sales Template</p>
                <p className="text-sm text-slate-600">
                  Pricing plans and product narrative already included.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section id="features" className="grid gap-4 md:grid-cols-3">
          {featureCards.map((card) => (
            <article key={card.title} className="feature-card panel border-soft reveal-up p-5">
              <p className="micro-label">Feature</p>
              <h3 className="brand-head mt-1 text-xl">{card.title}</h3>
              <p className="mt-3 text-sm leading-6 text-slate-700">{card.copy}</p>
            </article>
          ))}
        </section>

        <section id="pricing" className="pricing-panel panel border-soft reveal-up p-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="micro-label">Illustrative Product Packaging</p>
              <h3 className="brand-head mt-1 text-3xl">Explore possible product tiers</h3>
            </div>
            <Link href="/login" className="btn-primary">
              Run Demo
            </Link>
          </div>

          <div className="mt-5 grid gap-4 md:grid-cols-3">
            {pricing.map((plan) => (
              <article key={plan.name} className="pricing-card kpi-card">
                <p className="micro-label">{plan.name}</p>
                <p className="brand-head mt-2 text-3xl">{plan.price}</p>
                <p className="mt-2 text-sm text-slate-700">{plan.desc}</p>
                <ul className="mt-4 space-y-2 text-sm text-slate-700">
                  {plan.bullets.map((line) => (
                    <li key={line}>- {line}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
