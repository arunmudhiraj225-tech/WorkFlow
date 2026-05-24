import mongoose from "mongoose";

const workflowNodeSchema = new mongoose.Schema(
  {
    id: { type: String, required: true },
    type: { type: String, default: "workflowNode" },
    position: {
      x: { type: Number, default: 0 },
      y: { type: Number, default: 0 }
    },
    data: {
      label: { type: String, required: true },
      nodeType: {
        type: String,
        enum: ["trigger", "action", "ai", "logic"],
        required: true
      },
      provider: { type: String, default: "" },
      operation: { type: String, default: "" },
      config: { type: mongoose.Schema.Types.Mixed, default: {} }
    }
  },
  { _id: false }
);

const workflowEdgeSchema = new mongoose.Schema(
  {
    id: { type: String, required: true },
    source: { type: String, required: true },
    target: { type: String, required: true },
    type: { type: String, default: "smoothstep" },
    animated: { type: Boolean, default: true }
  },
  { _id: false }
);

const workflowSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
      maxlength: 160
    },
    description: {
      type: String,
      default: "",
      trim: true,
      maxlength: 1000
    },
    owner: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true
    },
    status: {
      type: String,
      enum: ["draft", "active", "paused", "archived"],
      default: "draft",
      index: true
    },
    trigger: {
      type: mongoose.Schema.Types.Mixed,
      default: {}
    },
    nodes: {
      type: [workflowNodeSchema],
      default: []
    },
    edges: {
      type: [workflowEdgeSchema],
      default: []
    },
    version: {
      type: Number,
      default: 1
    },
    tags: {
      type: [String],
      default: []
    },
    lastExecutionAt: {
      type: Date,
      default: null
    }
  },
  { timestamps: true }
);

workflowSchema.index({ owner: 1, updatedAt: -1 });
workflowSchema.index({ owner: 1, name: "text", description: "text", tags: "text" });

export const Workflow = mongoose.model("Workflow", workflowSchema);
