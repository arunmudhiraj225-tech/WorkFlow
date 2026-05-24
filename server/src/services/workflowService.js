import mongoose from "mongoose";
import { Workflow } from "../models/Workflow.js";
import { ApiError } from "../utils/ApiError.js";

export async function getDashboardMetrics(ownerId) {
  const [totalWorkflows, activeWorkflows, recentWorkflows] = await Promise.all([
    Workflow.countDocuments({ owner: ownerId }),
    Workflow.countDocuments({ owner: ownerId, status: "active" }),
    Workflow.find({ owner: ownerId }).sort({ updatedAt: -1 }).limit(5).lean()
  ]);

  return {
    totalWorkflows,
    activeWorkflows,
    executions: {
      total: 0,
      running: 0,
      successRate: null
    },
    agentEvents: 0,
    recentWorkflows: recentWorkflows.map(toWorkflowDTO)
  };
}

export async function listWorkflows(ownerId, query = {}) {
  const page = Math.max(Number(query.page || 1), 1);
  const limit = Math.min(Math.max(Number(query.limit || 20), 1), 100);
  const filter = { owner: ownerId };

  if (query.status) filter.status = query.status;
  if (query.search) filter.$text = { $search: query.search };

  const [items, total] = await Promise.all([
    Workflow.find(filter)
      .sort({ updatedAt: -1 })
      .skip((page - 1) * limit)
      .limit(limit)
      .lean(),
    Workflow.countDocuments(filter)
  ]);

  return {
    items: items.map(toWorkflowDTO),
    page,
    limit,
    total,
    totalPages: Math.ceil(total / limit) || 1
  };
}

export async function createWorkflow(ownerId, payload) {
  const workflow = await Workflow.create(normalizeWorkflowPayload(payload, ownerId));
  return toWorkflowDTO(workflow.toObject());
}

export async function getWorkflow(ownerId, workflowId) {
  const workflow = await findOwnedWorkflow(ownerId, workflowId);
  return toWorkflowDTO(workflow.toObject());
}

export async function updateWorkflow(ownerId, workflowId, payload) {
  const workflow = await findOwnedWorkflow(ownerId, workflowId);
  const nextPayload = normalizeWorkflowPayload(payload, ownerId, workflow);

  workflow.set({
    ...nextPayload,
    version: workflow.version + 1
  });

  await workflow.save();
  return toWorkflowDTO(workflow.toObject());
}

export async function duplicateWorkflow(ownerId, workflowId) {
  const workflow = await findOwnedWorkflow(ownerId, workflowId);
  const duplicate = await Workflow.create({
    name: `${workflow.name} Copy`,
    description: workflow.description,
    owner: ownerId,
    status: "draft",
    trigger: workflow.trigger,
    nodes: workflow.nodes,
    edges: workflow.edges,
    version: 1,
    tags: workflow.tags
  });

  return toWorkflowDTO(duplicate.toObject());
}

export async function deleteWorkflow(ownerId, workflowId) {
  const workflow = await findOwnedWorkflow(ownerId, workflowId);
  await workflow.deleteOne();
  return { deleted: true };
}

async function findOwnedWorkflow(ownerId, workflowId) {
  if (!mongoose.Types.ObjectId.isValid(workflowId)) {
    throw new ApiError(400, "Invalid workflow id.", "INVALID_WORKFLOW_ID");
  }

  const workflow = await Workflow.findOne({ _id: workflowId, owner: ownerId });

  if (!workflow) {
    throw new ApiError(404, "Workflow not found.", "WORKFLOW_NOT_FOUND");
  }

  return workflow;
}

function normalizeWorkflowPayload(payload, ownerId, existing = null) {
  return {
    name: payload.name ?? existing?.name,
    description: payload.description ?? existing?.description ?? "",
    owner: ownerId,
    status: payload.status ?? existing?.status ?? "draft",
    trigger: payload.trigger ?? existing?.trigger ?? {},
    nodes: payload.nodes ?? existing?.nodes ?? [],
    edges: payload.edges ?? existing?.edges ?? [],
    tags: payload.tags ?? existing?.tags ?? []
  };
}

function toWorkflowDTO(workflow) {
  return {
    id: workflow._id.toString(),
    name: workflow.name,
    description: workflow.description,
    status: workflow.status,
    trigger: workflow.trigger || {},
    nodes: workflow.nodes || [],
    edges: workflow.edges || [],
    version: workflow.version,
    tags: workflow.tags || [],
    lastExecutionAt: workflow.lastExecutionAt,
    createdAt: workflow.createdAt,
    updatedAt: workflow.updatedAt
  };
}
