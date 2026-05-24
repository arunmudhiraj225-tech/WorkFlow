import { Plus } from "lucide-react";
import { nodeCatalog } from "@/constants/nodeCatalog";

export default function NodePalette({ onAddNode }) {
  return (
    <aside className="rounded-md border border-line bg-panel p-4">
      <h2 className="text-sm font-semibold">Node palette</h2>
      <div className="mt-4 space-y-2">
        {nodeCatalog.map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              onClick={() => onAddNode(item)}
              className="flex w-full items-center justify-between rounded-md border border-line bg-[#101419] px-3 py-3 text-left text-sm text-slate-200 hover:border-signal"
            >
              <span className="flex items-center gap-3">
                <Icon size={17} className="text-signal" />
                <span>
                  <span className="block font-medium">{item.label}</span>
                  <span className="block text-xs capitalize text-slate-500">{item.nodeType}</span>
                </span>
              </span>
              <Plus size={16} className="text-slate-500" />
            </button>
          );
        })}
      </div>
    </aside>
  );
}
