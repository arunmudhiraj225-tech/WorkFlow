import { api } from "./api";

export async function getDashboard() {
  const { data } = await api.get("/workflows/dashboard");
  return data;
}

export async function listWorkflows(params = {}) {
  const { data } = await api.get("/workflows", { params });
  return data;
}

export async function createWorkflow(payload) {
  const { data } = await api.post("/workflows", payload);
  return data.workflow;
}

export async function getWorkflow(id) {
  const { data } = await api.get(`/workflows/${id}`);
  return data.workflow;
}

export async function updateWorkflow(id, payload) {
  const { data } = await api.put(`/workflows/${id}`, payload);
  return data.workflow;
}

export async function duplicateWorkflow(id) {
  const { data } = await api.post(`/workflows/${id}/duplicate`);
  return data.workflow;
}

export async function deleteWorkflow(id) {
  const { data } = await api.delete(`/workflows/${id}`);
  return data;
}
