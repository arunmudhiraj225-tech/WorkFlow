import AppShell from "@/components/AppShell/AppShell";
import ProtectedRoute from "@/components/ProtectedRoute/ProtectedRoute";

export default function ExecutionsPage() {
  return (
    <ProtectedRoute>
      <AppShell title="Executions">
        <div className="rounded-md border border-line bg-panel p-8 text-sm text-slate-400">
          Execution history, timeline links, filtering, and live updates are scheduled for Phase 4 and Phase 6.
        </div>
      </AppShell>
    </ProtectedRoute>
  );
}
