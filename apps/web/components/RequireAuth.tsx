import { useRouter } from "next/router";
import type { ReactNode } from "react";
import { useEffect, useState } from "react";
import { hasSession } from "../lib/hmsStore";

type RequireAuthProps = {
  children: ReactNode;
};

export default function RequireAuth({ children }: RequireAuthProps) {
  const router = useRouter();
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (!hasSession()) {
      const encodedNext = encodeURIComponent(router.asPath || "/app");
      router.replace(`/login?next=${encodedNext}`);
      return;
    }
    setReady(true);
  }, [router]);

  if (!ready) {
    return (
      <div className="app-background flex min-h-screen items-center justify-center p-6">
        <div className="panel border-soft w-full max-w-md p-6 text-center">
          <p className="micro-label">Secure Access</p>
          <h2 className="brand-head mt-2 text-2xl">Checking session</h2>
          <p className="mt-2 text-sm text-slate-600">
            Redirecting you to sign-in if needed.
          </p>
        </div>
      </div>
    );
  }

  return <>{children}</>;
}
