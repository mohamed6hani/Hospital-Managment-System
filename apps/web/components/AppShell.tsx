import Link from "next/link";
import { useRouter } from "next/router";
import type { ReactNode } from "react";
import { useEffect, useState } from "react";
import { clearSession, getSession } from "../lib/hmsStore";
import ThemeToggle from "./ThemeToggle";

type AppShellProps = {
  title: string;
  subtitle: string;
  children: ReactNode;
};

const NAV_ITEMS = [
  { href: "/app", label: "Overview" },
  { href: "/registration", label: "Patients" },
  { href: "/appointments", label: "Appointments" },
  { href: "/emr", label: "EMR Notes" },
  { href: "/orders", label: "Orders" },
  { href: "/pharmacy", label: "Pharmacy" },
  { href: "/billing", label: "Billing" },
];

export default function AppShell({ title, subtitle, children }: AppShellProps) {
  const router = useRouter();
  const [session, setSessionState] = useState<ReturnType<typeof getSession>>(null);

  useEffect(() => {
    setSessionState(getSession());
  }, []);

  const signOut = () => {
    clearSession();
    setSessionState(null);
    router.push("/login");
  };

  const currentPath = router.pathname;

  return (
    <div className="app-background min-h-screen text-slate-900">
      <div className="viewport-frame shell-frame flex w-full flex-col gap-5 py-5 lg:flex-row">
        <aside className="sidebar-panel panel border-soft lg:w-72 lg:shrink-0">
          <div className="border-soft border-b p-5">
            <p className="micro-label">ClinicFlow Pro</p>
            <h1 className="brand-head mt-2 text-2xl">HMS Seller Edition</h1>
            <p className="mt-2 text-sm text-slate-600">Built to run and ready to pitch.</p>
          </div>

          <nav className="nav-stack space-y-1 p-3">
            {NAV_ITEMS.map((item) => {
              const active = currentPath === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`menu-item ${active ? "menu-item-active" : ""}`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="border-soft border-t p-4">
            <p className="text-xs uppercase tracking-[0.12em] text-slate-500">Session</p>
            <p className="mt-2 text-sm font-semibold text-slate-800">
              {session?.displayName ?? "Guest"}
            </p>
            <p className="text-xs text-slate-600">{session?.email ?? "No active session"}</p>
            <button type="button" onClick={signOut} className="btn-outline mt-3 w-full">
              Sign out
            </button>
          </div>
        </aside>

        <main className="content-column min-w-0 flex-1 space-y-4">
          <header className="workspace-header panel border-soft px-5 py-4">
            <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
              <div className="min-w-0">
                <p className="micro-label">Operations Workspace</p>
                <h2 className="brand-head mt-1 text-3xl text-slate-900">{title}</h2>
                <p className="mt-1 text-sm text-slate-600">{subtitle}</p>
              </div>

              <div className="header-actions flex items-center gap-2">
                <ThemeToggle />
                <Link href={router.asPath || "/app"} locale="en" className="btn-outline">
                  EN
                </Link>
                <Link href={router.asPath || "/app"} locale="ar" className="btn-outline">
                  AR
                </Link>
                <Link href="/" className="btn-outline">
                  Public Site
                </Link>
              </div>
            </div>
          </header>

          <section className="space-y-4">{children}</section>
        </main>
      </div>
    </div>
  );
}
