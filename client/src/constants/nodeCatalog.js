import { Bot, GitBranch, Mail, MessageSquare, Play, Rows3, Split } from "lucide-react";

export const nodeCatalog = [
  {
    id: "manual-trigger",
    label: "Manual Trigger",
    nodeType: "trigger",
    provider: "core",
    operation: "manual",
    icon: Play,
    defaultConfig: { mode: "manual" }
  },
  {
    id: "gmail-send",
    label: "Send Gmail",
    nodeType: "action",
    provider: "gmail",
    operation: "send_email",
    icon: Mail,
    defaultConfig: { to: "", subject: "", body: "" }
  },
  {
    id: "slack-message",
    label: "Post Slack",
    nodeType: "action",
    provider: "slack",
    operation: "post_message",
    icon: MessageSquare,
    defaultConfig: { channel: "", message: "" }
  },
  {
    id: "discord-message",
    label: "Post Discord",
    nodeType: "action",
    provider: "discord",
    operation: "post_message",
    icon: MessageSquare,
    defaultConfig: { channelId: "", message: "" }
  },
  {
    id: "sheets-append",
    label: "Append Sheet Row",
    nodeType: "action",
    provider: "google-sheets",
    operation: "append_row",
    icon: Rows3,
    defaultConfig: { spreadsheetId: "", range: "", values: "" }
  },
  {
    id: "ai-extract",
    label: "AI Extract",
    nodeType: "ai",
    provider: "openrouter",
    operation: "extract_fields",
    icon: Bot,
    defaultConfig: { fields: "name,email,amount", instruction: "" }
  },
  {
    id: "condition",
    label: "Condition",
    nodeType: "logic",
    provider: "core",
    operation: "condition",
    icon: Split,
    defaultConfig: { expression: "" }
  }
];

export function createNodeFromCatalogItem(item, index = 0) {
  return {
    id: `${item.id}-${Date.now()}-${index}`,
    type: "workflowNode",
    position: {
      x: 160 + index * 260,
      y: 160 + (index % 2) * 90
    },
    data: {
      label: item.label,
      nodeType: item.nodeType,
      provider: item.provider,
      operation: item.operation,
      config: { ...item.defaultConfig }
    }
  };
}

export function buildStarterWorkflow() {
  const nodes = [
    createNodeFromCatalogItem(nodeCatalog[0], 0),
    createNodeFromCatalogItem(nodeCatalog[5], 1),
    createNodeFromCatalogItem(nodeCatalog[2], 2)
  ];

  return {
    nodes,
    edges: [
      {
        id: `${nodes[0].id}-${nodes[1].id}`,
        source: nodes[0].id,
        target: nodes[1].id,
        type: "smoothstep",
        animated: true
      },
      {
        id: `${nodes[1].id}-${nodes[2].id}`,
        source: nodes[1].id,
        target: nodes[2].id,
        type: "smoothstep",
        animated: true
      }
    ]
  };
}
