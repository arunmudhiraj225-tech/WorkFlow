export default function NodeConfigPanel({ node, onUpdateNode }) {
  if (!node) {
    return (
      <aside className="rounded-md border border-line bg-panel p-4">
        <h2 className="text-sm font-semibold">Configuration</h2>
        <p className="mt-3 text-sm text-slate-400">Select a node to edit its settings.</p>
      </aside>
    );
  }

  const updateData = (field, value) => {
    onUpdateNode(node.id, {
      ...node.data,
      [field]: value
    });
  };

  const updateConfig = (field, value) => {
    onUpdateNode(node.id, {
      ...node.data,
      config: {
        ...node.data.config,
        [field]: value
      }
    });
  };

  return (
    <aside className="rounded-md border border-line bg-panel p-4">
      <h2 className="text-sm font-semibold">Configuration</h2>
      <div className="mt-4 space-y-4">
        <label className="block">
          <span className="mb-2 block text-xs text-slate-400">Label</span>
          <input
            value={node.data.label || ""}
            onChange={(event) => updateData("label", event.target.value)}
            className="h-10 w-full rounded-md border border-line bg-[#101419] px-3 text-sm outline-none focus:border-signal"
          />
        </label>
        <label className="block">
          <span className="mb-2 block text-xs text-slate-400">Provider</span>
          <input
            value={node.data.provider || ""}
            onChange={(event) => updateData("provider", event.target.value)}
            className="h-10 w-full rounded-md border border-line bg-[#101419] px-3 text-sm outline-none focus:border-signal"
          />
        </label>
        <label className="block">
          <span className="mb-2 block text-xs text-slate-400">Operation</span>
          <input
            value={node.data.operation || ""}
            onChange={(event) => updateData("operation", event.target.value)}
            className="h-10 w-full rounded-md border border-line bg-[#101419] px-3 text-sm outline-none focus:border-signal"
          />
        </label>
        <div className="space-y-3 border-t border-line pt-4">
          {Object.entries(node.data.config || {}).map(([key, value]) => (
            <label key={key} className="block">
              <span className="mb-2 block text-xs capitalize text-slate-400">{key}</span>
              <input
                value={value || ""}
                onChange={(event) => updateConfig(key, event.target.value)}
                className="h-10 w-full rounded-md border border-line bg-[#101419] px-3 text-sm outline-none focus:border-signal"
              />
            </label>
          ))}
        </div>
      </div>
    </aside>
  );
}
