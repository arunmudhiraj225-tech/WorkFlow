import Link from "next/link";

export default function AuthCard({ title, subtitle, footerHref, footerText, footerLabel, children }) {
  return (
    <main className="flex min-h-screen items-center justify-center bg-ink px-4 py-10">
      <section className="w-full max-w-md rounded-md border border-line bg-panel p-6 shadow-2xl shadow-black/20">
        <div className="mb-6">
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.22em] text-signal">Agentflow_AI</p>
          <h1 className="text-2xl font-semibold text-white">{title}</h1>
          <p className="mt-2 text-sm leading-6 text-slate-400">{subtitle}</p>
        </div>

        {children}

        <p className="mt-6 text-sm text-slate-400">
          {footerText}{" "}
          <Link href={footerHref} className="font-medium text-signal hover:text-teal-200">
            {footerLabel}
          </Link>
        </p>
      </section>
    </main>
  );
}
