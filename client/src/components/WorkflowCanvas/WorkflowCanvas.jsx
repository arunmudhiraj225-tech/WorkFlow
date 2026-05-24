import { Background, Controls, MiniMap, ReactFlow, addEdge, useEdgesState, useNodesState } from "@xyflow/react";
import "@xyflow/react/dist/style.css";
import { useCallback, useEffect } from "react";
import CustomNode from "./CustomNode";

const nodeTypes = {
  workflowNode: CustomNode
};

export default function WorkflowCanvas({ nodes, edges, onChange, onNodeSelect }) {
  const [localNodes, setNodes, onNodesChange] = useNodesState(nodes);
  const [localEdges, setEdges, onEdgesChange] = useEdgesState(edges);

  useEffect(() => {
    setNodes(nodes);
  }, [nodes, setNodes]);

  useEffect(() => {
    setEdges(edges);
  }, [edges, setEdges]);

  useEffect(() => {
    onChange?.(localNodes, localEdges);
  }, [localNodes, localEdges, onChange]);

  const onConnect = useCallback(
    (connection) => {
      setEdges((currentEdges) =>
        addEdge({ ...connection, type: "smoothstep", animated: true }, currentEdges)
      );
    },
    [setEdges]
  );

  return (
    <div className="h-full min-h-[520px] overflow-hidden rounded-md border border-line bg-[#0f1419]">
      <ReactFlow
        nodes={localNodes}
        edges={localEdges}
        nodeTypes={nodeTypes}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        onNodeClick={(_, node) => onNodeSelect?.(node)}
        fitView
      >
        <Background color="#2a323c" gap={18} />
        <Controls />
        <MiniMap nodeColor="#2dd4bf" maskColor="rgba(16,20,24,0.72)" />
      </ReactFlow>
    </div>
  );
}
