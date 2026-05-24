import { create } from "zustand";
import * as workflowService from "@/services/workflowService";

export const useWorkflowStore = create((set, get) => ({
  workflows: [],
  activeWorkflow: null,
  dashboard: null,
  isLoading: false,
  error: null,
  fetchDashboard: async () => {
    set({ isLoading: true, error: null });
    try {
      const dashboard = await workflowService.getDashboard();
      set({ dashboard, isLoading: false });
      return dashboard;
    } catch (error) {
      return setWorkflowError(set, error, "Unable to load dashboard.");
    }
  },
  fetchWorkflows: async (params = {}) => {
    set({ isLoading: true, error: null });
    try {
      const result = await workflowService.listWorkflows(params);
      set({ workflows: result.items, isLoading: false });
      return result;
    } catch (error) {
      return setWorkflowError(set, error, "Unable to load workflows.");
    }
  },
  createWorkflow: async (payload) => {
    set({ isLoading: true, error: null });
    try {
      const workflow = await workflowService.createWorkflow(payload);
      set({ activeWorkflow: workflow, workflows: [workflow, ...get().workflows], isLoading: false });
      return { ok: true, workflow };
    } catch (error) {
      return setWorkflowError(set, error, "Unable to create workflow.");
    }
  },
  fetchWorkflow: async (id) => {
    set({ isLoading: true, error: null });
    try {
      const workflow = await workflowService.getWorkflow(id);
      set({ activeWorkflow: workflow, isLoading: false });
      return workflow;
    } catch (error) {
      return setWorkflowError(set, error, "Unable to load workflow.");
    }
  },
  updateWorkflow: async (id, payload) => {
    set({ isLoading: true, error: null });
    try {
      const workflow = await workflowService.updateWorkflow(id, payload);
      set({
        activeWorkflow: workflow,
        workflows: get().workflows.map((item) => (item.id === workflow.id ? workflow : item)),
        isLoading: false
      });
      return { ok: true, workflow };
    } catch (error) {
      return setWorkflowError(set, error, "Unable to save workflow.");
    }
  },
  duplicateWorkflow: async (id) => {
    set({ isLoading: true, error: null });
    try {
      const workflow = await workflowService.duplicateWorkflow(id);
      set({ workflows: [workflow, ...get().workflows], isLoading: false });
      return { ok: true, workflow };
    } catch (error) {
      return setWorkflowError(set, error, "Unable to duplicate workflow.");
    }
  },
  deleteWorkflow: async (id) => {
    set({ isLoading: true, error: null });
    try {
      await workflowService.deleteWorkflow(id);
      set({
        workflows: get().workflows.filter((item) => item.id !== id),
        activeWorkflow: get().activeWorkflow?.id === id ? null : get().activeWorkflow,
        isLoading: false
      });
      return { ok: true };
    } catch (error) {
      return setWorkflowError(set, error, "Unable to delete workflow.");
    }
  }
}));

function setWorkflowError(set, error, fallbackMessage) {
  const message = error.response?.data?.message || fallbackMessage;
  set({ error: message, isLoading: false });
  return { ok: false, error: message };
}
