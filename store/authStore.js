import { create } from "zustand";

export const useAuthStore = create((set) => ({
  token: null,
  user: null,
  setAuth: (user, token) => {
    set({ user, token });
    if (typeof window !== "undefined") {
      localStorage.setItem("token", token);
    }
  },
  clearAuth: () => {
    set({ user: null, token: null });
    if (typeof window !== "undefined") {
      localStorage.removeItem("token");
    }
  },
}));