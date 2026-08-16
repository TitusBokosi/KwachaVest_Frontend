import { create } from 'zustand';

export const useAuthStore = create((set) => ({
  user: null,
  accessToken: null,
  isBootstrapping: true,

  setAuth: ({ user, accessToken }) => {
    set({ user, accessToken });
  },

  setAccessToken: (accessToken) => {
    set({ accessToken });
  },

  setUser: (user) => {
    set({ user });
  },

  clearAuth: () => {
    set({
      user: null,
      accessToken: null,
    });
  },

  finishBootstrap: () => {
    set({ isBootstrapping: false });
  },
}));
