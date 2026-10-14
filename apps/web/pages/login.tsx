import Link from "next/link";
import { useRouter } from "next/router";
import { FormEvent, useMemo, useState } from "react";
import { getDemoCredentials, setSession, validateCredentials } from "../lib/hmsStore";
import ThemeToggle from "../components/ThemeToggle";

export default function LoginPage() {
  const router = useRouter();
  const nextPath = useMemo(() => {
    const value = router.query.next;
    if (typeof value === "string" && value.startsWith("/")) return value;
    return "/app";
  }, [router.query.next]);

  const [email, setEmail] = useState(getDemoCredentials().email);
  const [password, setPassword] = useState(getDemoCredentials().password);
  const [error, setError] = useState("");

  const onSubmit = (event: FormEvent) => {
    event.preventDefault();
    setError("");

    if (!validateCredentials(email, password)) {
      setError("Invalid credentials. Use the included demo account.");
      return;
    }

    setSession(email.trim().toLowerCase(), "Clinic Owner");
    router.push(nextPath);
  };

  const quickDemo = () => {
    const demo = getDemoCredentials();
    setSession(demo.email, "Clinic Owner");
    router.push("/app");
  };

  return (
    <div className="app-background flex min-h-screen items-center justify-center px-4 py-10">
      <div className="viewport-frame auth-card panel border-soft grid w-full overflow-hidden md:grid-cols-[1.12fr,0.88fr]">
        <section className="auth-showcase min-w-0 border-soft border-b p-6 md:border-b-0 md:border-r md:p-8">
          <p className="micro-label">Sales Demo Portal</p>
          <h1 className="brand-head mt-2 text-4xl leading-tight">
            Sign in to run the full hospital operations web app.
          </h1>
          <p className="mt-3 text-sm text-slate-700">
            This account unlocks the complete product workflow: patients,
            appointments, clinical notes, orders, pharmacy, and billing.
          </p>

          <div className="mt-5 grid gap-3">
            <div className="kpi-card">
              <p className="micro-label">Demo Email</p>
              <p className="mt-1 font-semibold text-slate-900">{getDemoCredentials().email}</p>
            </div>
            <div className="kpi-card">
              <p className="micro-label">Demo Password</p>
              <p className="mt-1 font-semibold text-slate-900">{getDemoCredentials().password}</p>
            </div>
          </div>
        </section>

        <section className="auth-form-panel min-w-0 p-6 md:p-8">
          <div className="mb-4 flex justify-end">
            <ThemeToggle />
          </div>
          <form onSubmit={onSubmit} className="space-y-4">
            <div>
              <label className="micro-label">Work Email</label>
              <input
                className="input mt-1"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="owner@clinicflow.app"
                type="email"
                autoComplete="email"
                required
              />
            </div>

            <div>
              <label className="micro-label">Password</label>
              <input
                className="input mt-1"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                type="password"
                autoComplete="current-password"
                required
              />
            </div>

            {error ? <p className="text-sm font-semibold text-red-700">{error}</p> : null}

            <button type="submit" className="btn-primary w-full">
              Open Operations Dashboard
            </button>
            <button type="button" className="btn-outline w-full" onClick={quickDemo}>
              One-click demo login
            </button>
          </form>

          <div className="mt-5 text-sm text-slate-600">
            Need public product view first?{" "}
            <Link href="/" className="font-semibold text-slate-900 underline underline-offset-2">
              Go back to landing page
            </Link>
            .
          </div>
        </section>
      </div>
    </div>
  );
}
