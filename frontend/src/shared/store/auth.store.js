import { create } from "zustand";

/**
 * Global authentication state store keeping access tokens in memory only.
 * Refresh tokens remain protected inside HttpOnly server cookies.
 */
export const useAuthStore = create((set) => ({
  user: null,
  isAuthenticated: false,
  role: null, // "admin" | "user" | null
  accessToken: null,
  isLoading: false,
  isInitialized: false,

  setUser: (user, role, accessToken = null) =>
    set((state) => ({
      user,
      role: user ? role : null,
      isAuthenticated: !!user,
      accessToken: accessToken !== null ? accessToken : user ? state.accessToken : null,
      isInitialized: true
    })),

  setSession: ({ user, role, accessToken = null }) =>
    set({
      user,
      role: user ? role : null,
      isAuthenticated: !!user,
      accessToken,
      isLoading: false,
      isInitialized: true
    }),

  setAccessToken: (accessToken) => set({ accessToken }),
  setLoading: (isLoading) => set({ isLoading }),
  markInitialized: () => set({ isInitialized: true }),

  logout: () =>
    set({
      user: null,
      role: null,
      isAuthenticated: false,
      accessToken: null,
      isLoading: false,
      isInitialized: true
    })
}));
