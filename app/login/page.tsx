import { redirect } from "next/navigation";

import { LoginForm } from "@/components/login-form";
import { DEMO_USER } from "@/lib/auth";
import { getSession } from "@/lib/session";

export const dynamic = "force-dynamic";

export default async function LoginPage() {
  const session = await getSession();

  if (session.isLoggedIn) {
    redirect("/");
  }

  return (
    <main className="flex min-h-screen items-center justify-center px-4 py-10">
      <div className="w-full max-w-md rounded-3xl border border-white/70 bg-white/85 p-8 shadow-soft backdrop-blur">
        <div className="mb-8">
          <p className="text-sm font-medium uppercase tracking-[0.24em] text-emerald-600">
            Rewrite Tool
          </p>
          <h1 className="mt-3 text-3xl font-semibold tracking-tight text-slate-900">
            Sign in to continue
          </h1>
          <p className="mt-3 text-sm leading-6 text-slate-500">
            Use the fixed demo account below. The login state is stored with
            iron-session.
          </p>
        </div>

        <div className="mb-6 rounded-2xl border border-emerald-100 bg-emerald-50 p-4 text-sm text-emerald-900">
          <p>Email: {DEMO_USER.email}</p>
          <p className="mt-1">Password: {DEMO_USER.password}</p>
        </div>

        <LoginForm />
      </div>
    </main>
  );
}
