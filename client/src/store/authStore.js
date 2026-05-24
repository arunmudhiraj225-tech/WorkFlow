import { create } from "zustand";
import { persist } from "zustand/middleware";
import * as authService from "@/services/authService";
import { setAuthToken } from "@/services/api";

export const useAuthStore = create(
  persist(
    (set, get) => ({
      user: null,
      token: null,
      isHydrated: false,
      isLoading: false,
      error: null,
      setHydrated: () => set({ isHydrated: true }),
      register: async (payload) => {
        set({ isLoading: true, error: null });
        try {
          const data = await authService.register(payload);
          window.localStorage.setItem("agentflow-auth-token", data.token);
          setAuthToken(data.token);
          set({ user: data.user, token: data.token, isLoading: false });
          return { ok: true, user: data.user };
        } catch (error) {
          const message = getAuthErrorMessage(error, "Registration failed.");
          set({ error: message, isLoading: false });
          return { ok: false, error: message };
        }
      },
      login: async (payload) => {
        set({ isLoading: true, error: null });
        try {
          const data = await authService.login(payload);
          window.localStorage.setItem("agentflow-auth-token", data.token);
          setAuthToken(data.token);
          set({ user: data.user, token: data.token, isLoading: false });
          return { ok: true, user: data.user };
        } catch (error) {
          const message = getAuthErrorMessage(error, "Login failed.");
          set({ error: message, isLoading: false });
          return { ok: false, error: message };
        }
      },
      loadProfile: async () => {
        const token = get().token || window.localStorage.getItem("agentflow-auth-token");
        if (!token) return null;

        setAuthToken(token);
        set({ isLoading: true, error: null });

        try {
          const user = await authService.getMe();
          set({ user, token, isLoading: false });
          return user;
        } catch (_error) {
          get().logout();
          return null;
        }
      },
      logout: () => {
        if (typeof window !== "undefined") {
          window.localStorage.removeItem("agentflow-auth-token");
        }
        setAuthToken(null);
        set({ user: null, token: null, isLoading: false, error: null });
      }
    }),
    {
      name: "agentflow-auth",
      partialize: (state) => ({ user: state.user, token: state.token }),
      onRehydrateStorage: () => (state) => {
        state?.setHydrated();
        if (state?.token) setAuthToken(state.token);
      }
    }
  )
);

function getAuthErrorMessage(error, fallbackMessage) {
  if (error.response?.data?.message) return error.response.data.message;
  if (error.code === "ERR_NETWORK") {
    return "Unable to reach the API. Check that the backend is running and CORS allows this frontend URL.";
  }
  return fallbackMessage;
}
