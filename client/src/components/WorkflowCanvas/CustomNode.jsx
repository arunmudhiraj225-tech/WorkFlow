import { Handle, Position } from "@xyflow/react";

const typeStyles = {
  trigger: "border-teal-400/50 bg-teal-400/10 text-teal-200",
  action: "border-sky-400/50 bg-sky-400/10 text-sky-200",
  ai: "border-fuchsia-400/50 bg-fuchsia-400/10 text-fuchsia-200",
  logic: "border-amber-400/50 bg-amber-400/10 text-amber-200"
};

export default function CustomNode({ data }) {
  return (
    <div className="min-w-48 rounded-md border border-line bg-panel p-3 shadow-xl shadow-black/20">
      <Handle type="target" position={Position.Left} className="!bg-slate-400" />
      <div className="flex items-center justify-between gap-3">
        <p className="text-sm font-semibold text-white">{data.label}</p>
        <span className={`rounded-md border px-2 py-1 text-[10px] uppercase ${typeStyles[data.nodeType]}`}>
          {data.nodeType}
        </span>
      </div>
      <p className="mt-2 text-xs text-slate-400">
        {data.provider} / {data.operation}
      </p>
      <Handle type="source" position={Position.Right} className="!bg-slate-400" />
    </div>
  );
}
