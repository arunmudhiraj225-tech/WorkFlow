import Link from "next/link";
import { useEffect } from "react";
import AppShell from "@/components/AppShell/AppShell";
import MetricGrid from "@/components/MetricGrid/MetricGrid";
import ProtectedRoute from "@/components/ProtectedRoute/ProtectedRoute";
import { useWorkflowStore } from "@/store/workflowStore";

export default function DashboardPage() {
  const { dashboard, fetchDashboard } = useWorkflowStore();

  useEffect(() => {
    fetchDashboard();
  }, [fetchDashboard]);

  const metrics = [
    { label: "Total workflows", value: dashboard?.totalWorkflows ?? 0, hint: "Saved automations" },
    { label: "Active workflows", value: dashboard?.activeWorkflows ?? 0, hint: "Ready to execute" },
    { label: "Success rate", value: dashboard?.executions?.successRate ?? "--", hint: "Execution engine arrives next" },
    { label: "Agent events", value: dashboard?.agentEvents ?? 0, hint: "Realtime layer pending" }
  ];

  return (
    <ProtectedRoute>
      <AppShell title="Dashboard">
        <MetricGrid metrics={metrics} />

        <section className="mt-6 grid gap-6 lg:grid-cols-[1.3fr_0.7fr]">
          <div className="rounded-md border border-line bg-panel p-5">
            <div className="flex items-center justify-between gap-4">
              <h2 className="text-base font-semibold">Recent workflows</h2>
              <Link href="/workflows/builder" className="rounded-md bg-signal px-3 py-2 text-sm font-semibold text-ink">
                New workflow
              </Link>
            </div>
            <div className="mt-5 space-y-3">
              {(dashboard?.recentWorkflows || []).length ? (
                dashboard.recentWorkflows.map((workflow) => (
                  <Link
                    key={workflow.id}
                    href={`/workflows/${workflow.id}`}
                    className="flex items-center justify-between rounded-md border border-line bg-[#101419] px-4 py-3 text-sm hover:border-signal"
                  >
                    <span>
                      <span className="block font-medium text-white">{workflow.name}</span>
                      <span className="block text-xs text-slate-500">
                        {workflow.nodes.length} nodes / version {workflow.version}
                      </span>
                    </span>
                    <span className="rounded-md bg-slate-800 px-2 py-1 text-xs capitalize text-slate-300">
                      {workflow.status}
                    </span>
                  </Link>
                ))
              ) : (
                <div className="rounded-md border border-dashed border-line p-8 text-center text-sm text-slate-400">
                  No workflows yet. Create your first automation from the builder.
                </div>
              )}
            </div>
          </div>

          <div className="rounded-md border border-line bg-panel p-5">
            <h2 className="text-base font-semibold">AI reasoning activity</h2>
            <div className="mt-5 space-y-3">
              {["Planner", "Execution", "Validation", "Recovery", "Monitoring"].map((agent) => (
                <div key={agent} className="flex items-center justify-between rounded-md bg-[#101419] px-3 py-2 text-sm">
                  <span>{agent} agent</span>
                  <span className="text-xs text-slate-500">standby</span>
                </div>
              ))}
            </div>
          </div>
        </section>
      </AppShell>
    </ProtectedRoute>
  );
}
