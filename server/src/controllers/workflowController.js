import {
  createWorkflow,
  deleteWorkflow,
  duplicateWorkflow,
  getDashboardMetrics,
  getWorkflow,
  listWorkflows,
  updateWorkflow
} from "../services/workflowService.js";

export async function dashboard(req, res) {
  const metrics = await getDashboardMetrics(req.user.id);
  res.json(metrics);
}

export async function index(req, res) {
  const result = await listWorkflows(req.user.id, req.query);
  res.json(result);
}

export async function create(req, res) {
  const workflow = await createWorkflow(req.user.id, req.body);
  res.status(201).json({ workflow });
}

export async function show(req, res) {
  const workflow = await getWorkflow(req.user.id, req.params.id);
  res.json({ workflow });
}

export async function update(req, res) {
  const workflow = await updateWorkflow(req.user.id, req.params.id, req.body);
  res.json({ workflow });
}

export async function duplicate(req, res) {
  const workflow = await duplicateWorkflow(req.user.id, req.params.id);
  res.status(201).json({ workflow });
}

export async function destroy(req, res) {
  const result = await deleteWorkflow(req.user.id, req.params.id);
  res.json(result);
}
