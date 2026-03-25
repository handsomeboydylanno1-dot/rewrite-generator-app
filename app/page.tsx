import { LogoutButton } from "@/components/logout-button";
import { RewriteTool } from "@/components/rewrite-tool";
import { requireLogin } from "@/lib/auth";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const session = await requireLogin();

  return (
    <main className="min-h-screen px-4 py-10 md:px-6">
      <div className="mx-auto flex max-w-5xl flex-col gap-6">
        <section className="flex flex-col gap-4 rounded-3xl border border-white/70 bg-white/80 p-6 shadow-soft backdrop-blur md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-emerald-600">
              Logged In
            </p>
            <h1 className="mt-1 text-3xl font-semibold tracking-tight text-slate-900">
              Rewrite Generator
            </h1>
            <p className="mt-2 text-sm text-slate-500">
              Current account: {session.email}
            </p>
          </div>
          <LogoutButton />
        </section>

        <RewriteTool />
      </div>
    </main>
  );
}
