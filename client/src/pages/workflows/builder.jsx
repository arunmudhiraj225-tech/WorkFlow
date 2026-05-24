import { useRouter } from "next/router";
import { useCallback, useMemo, useState } from "react";
import AppShell from "@/components/AppShell/AppShell";
import ProtectedRoute from "@/components/ProtectedRoute/ProtectedRoute";
import WorkflowCanvas from "@/components/WorkflowCanvas/WorkflowCanvas";
import { buildStarterWorkflow } from "@/constants/nodeCatalog";
import { useWorkflowStore } from "@/store/workflowStore";

export default function WorkflowBuilderPage() {
  const router = useRouter();
  const starterWorkflow = useMemo(() => buildStarterWorkflow(), []);
  const { createWorkflow, isLoading, error } = useWorkflowStore();
  const [name, setName] = useState("New AI Workflow");
  const [description, setDescription] = useState("Draft workflow created from the builder.");
  const [nodes, setNodes] = useState(starterWorkflow.nodes);
  const [edges, setEdges] = useState(starterWorkflow.edges);

  const handleCanvasChange = useCallback((nextNodes, nextEdges) => {
    setNodes(nextNodes);
    setEdges(nextEdges);
  }, []);

  const handleSave = async () => {
    const result = await createWorkflow({
      name,
      description,
      status: "draft",
      nodes,
      edges,
      tags: ["builder"]
    });

    if (result.ok) router.push(`/workflows/${result.workflow.id}`);
  };

  return (
    <ProtectedRoute>
      <AppShell title="Workflow Builder">
        <section className="grid gap-6 lg:grid-cols-[380px_1fr]">
          <div className="rounded-md border border-line bg-panel p-5">
            <h2 className="text-base font-semibold">Workflow draft</h2>
            <label className="mt-4 block">
              <span className="mb-2 block text-xs text-slate-400">Name</span>
              <input
                value={name}
                onChange={(event) => setName(event.target.value)}
                className="h-10 w-full rounded-md border border-line bg-[#101419] px-3 text-sm outline-none focus:border-signal"
              />
            </label>
            <label className="mt-4 block">
              <span className="mb-2 block text-xs text-slate-400">Prompt or description</span>
              <textarea
                value={description}
                onChange={(event) => setDescription(event.target.value)}
                className="min-h-40 w-full rounded-md border border-line bg-[#101419] p-3 text-sm outline-none focus:border-signal"
                placeholder="Describe the automation you want to build..."
              />
            </label>
            {error ? <p className="mt-4 rounded-md border border-red-500/30 bg-red-500/10 px-3 py-2 text-sm text-red-200">{error}</p> : null}
            <button
              onClick={handleSave}
              disabled={isLoading}
              className="mt-4 h-11 w-full rounded-md bg-signal text-sm font-semibold text-ink disabled:opacity-60"
            >
              {isLoading ? "Saving..." : "Save workflow"}
            </button>
          </div>
          <WorkflowCanvas nodes={nodes} edges={edges} onChange={handleCanvasChange} />
        </section>
      </AppShell>
    </ProtectedRoute>
  );
}
