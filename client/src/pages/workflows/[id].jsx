import { useRouter } from "next/router";
import { useCallback, useEffect, useMemo, useState } from "react";
import AppShell from "@/components/AppShell/AppShell";
import NodeConfigPanel from "@/components/NodeConfigPanel/NodeConfigPanel";
import NodePalette from "@/components/NodePalette/NodePalette";
import ProtectedRoute from "@/components/ProtectedRoute/ProtectedRoute";
import WorkflowCanvas from "@/components/WorkflowCanvas/WorkflowCanvas";
import { createNodeFromCatalogItem } from "@/constants/nodeCatalog";
import { useWorkflowStore } from "@/store/workflowStore";

export default function WorkflowEditorPage() {
  const router = useRouter();
  const { id } = router.query;
  const {
    activeWorkflow,
    fetchWorkflow,
    updateWorkflow,
    duplicateWorkflow,
    deleteWorkflow,
    isLoading,
    error
  } = useWorkflowStore();
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [status, setStatus] = useState("draft");
  const [nodes, setNodes] = useState([]);
  const [edges, setEdges] = useState([]);
  const [selectedNodeId, setSelectedNodeId] = useState(null);

  useEffect(() => {
    if (id) fetchWorkflow(id);
  }, [id, fetchWorkflow]);

  useEffect(() => {
    if (!activeWorkflow || activeWorkflow.id !== id) return;

    setName(activeWorkflow.name);
    setDescription(activeWorkflow.description || "");
    setStatus(activeWorkflow.status);
    setNodes(activeWorkflow.nodes || []);
    setEdges(activeWorkflow.edges || []);
  }, [activeWorkflow, id]);

  const selectedNode = useMemo(
    () => nodes.find((node) => node.id === selectedNodeId) || null,
    [nodes, selectedNodeId]
  );

  const handleCanvasChange = useCallback((nextNodes, nextEdges) => {
    setNodes(nextNodes);
    setEdges(nextEdges);
  }, []);

  const handleAddNode = (catalogItem) => {
    const node = createNodeFromCatalogItem(catalogItem, nodes.length);
    setNodes((currentNodes) => [...currentNodes, node]);
    setSelectedNodeId(node.id);
  };

  const handleUpdateNode = (nodeId, data) => {
    setNodes((currentNodes) =>
      currentNodes.map((node) => (node.id === nodeId ? { ...node, data } : node))
    );
  };

  const handleSave = async () => {
    await updateWorkflow(id, {
      name,
      description,
      status,
      nodes,
      edges
    });
  };

  const handleDuplicate = async () => {
    const result = await duplicateWorkflow(id);
    if (result.ok) router.push(`/workflows/${result.workflow.id}`);
  };

  const handleDelete = async () => {
    const result = await deleteWorkflow(id);
    if (result.ok) router.push("/dashboard");
  };

  return (
    <ProtectedRoute>
      <AppShell title="Workflow Editor">
        <div className="mb-4 rounded-md border border-line bg-panel p-4">
          <div className="grid gap-3 lg:grid-cols-[1fr_1.4fr_160px_auto] lg:items-end">
            <label className="block">
              <span className="mb-2 block text-xs text-slate-400">Name</span>
              <input
                value={name}
                onChange={(event) => setName(event.target.value)}
                className="h-10 w-full rounded-md border border-line bg-[#101419] px-3 text-sm outline-none focus:border-signal"
              />
            </label>
            <label className="block">
              <span className="mb-2 block text-xs text-slate-400">Description</span>
              <input
                value={description}
                onChange={(event) => setDescription(event.target.value)}
                className="h-10 w-full rounded-md border border-line bg-[#101419] px-3 text-sm outline-none focus:border-signal"
              />
            </label>
            <label className="block">
              <span className="mb-2 block text-xs text-slate-400">Status</span>
              <select
                value={status}
                onChange={(event) => setStatus(event.target.value)}
                className="h-10 w-full rounded-md border border-line bg-[#101419] px-3 text-sm outline-none focus:border-signal"
              >
                <option value="draft">Draft</option>
                <option value="active">Active</option>
                <option value="paused">Paused</option>
                <option value="archived">Archived</option>
              </select>
            </label>
            <div className="flex gap-2">
              <button
                onClick={handleSave}
                disabled={isLoading}
                className="h-10 rounded-md bg-signal px-4 text-sm font-semibold text-ink disabled:opacity-60"
              >
                Save
              </button>
              <button
                onClick={handleDuplicate}
                className="h-10 rounded-md border border-line px-4 text-sm font-semibold text-slate-200 hover:bg-slate-900"
              >
                Duplicate
              </button>
              <button
                onClick={handleDelete}
                className="h-10 rounded-md border border-red-500/40 px-4 text-sm font-semibold text-red-200 hover:bg-red-500/10"
              >
                Delete
              </button>
            </div>
          </div>
          {error ? <p className="mt-3 rounded-md border border-red-500/30 bg-red-500/10 px-3 py-2 text-sm text-red-200">{error}</p> : null}
        </div>

        <section className="grid min-h-[calc(100vh-13rem)] gap-4 lg:grid-cols-[260px_1fr_320px]">
          <NodePalette onAddNode={handleAddNode} />
          <WorkflowCanvas
            nodes={nodes}
            edges={edges}
            onChange={handleCanvasChange}
            onNodeSelect={(node) => setSelectedNodeId(node.id)}
          />
          <NodeConfigPanel node={selectedNode} onUpdateNode={handleUpdateNode} />
        </section>
      </AppShell>
    </ProtectedRoute>
  );
}
