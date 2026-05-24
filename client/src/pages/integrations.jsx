import AppShell from "@/components/AppShell/AppShell";
import ProtectedRoute from "@/components/ProtectedRoute/ProtectedRoute";

const providers = ["Gmail", "Slack", "Discord", "Google Sheets"];

export default function IntegrationsPage() {
  return (
    <ProtectedRoute>
      <AppShell title="Integrations">
        <section className="grid gap-4 md:grid-cols-2">
          {providers.map((provider) => (
            <article key={provider} className="rounded-md border border-line bg-panel p-5">
              <div className="flex items-center justify-between">
                <h2 className="font-semibold">{provider}</h2>
                <span className="rounded-md bg-slate-800 px-2 py-1 text-xs text-slate-300">Disconnected</span>
              </div>
              <p className="mt-3 text-sm text-slate-400">OAuth connection flow arrives in Phase 5.</p>
            </article>
          ))}
        </section>
      </AppShell>
    </ProtectedRoute>
  );
}
