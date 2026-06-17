import type { AuthProvider, Session, User } from "@/backend";
import { create } from "zustand";
import { persist } from "zustand/middleware";

interface AuthState {
  user: User | null;
  session: Session | null;
  authProvider: AuthProvider | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  setUser: (user: User | null) => void;
  setSession: (session: Session | null) => void;
  setAuthProvider: (provider: AuthProvider | null) => void;
  setIsLoading: (loading: boolean) => void;
  login: (user: User, session: Session, provider: AuthProvider) => void;
  logout: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      user: null,
      session: null,
      authProvider: null,
      isAuthenticated: false,
      isLoading: true,

      setUser: (user) =>
        set({
          user,
          isAuthenticated: !!user && !!get().session,
        }),

      setSession: (session) =>
        set({
          session,
          isAuthenticated: !!session && !!get().user,
        }),

      setAuthProvider: (authProvider) => set({ authProvider }),

      setIsLoading: (isLoading) => set({ isLoading }),

      login: (user, session, authProvider) =>
        set({
          user,
          session,
          authProvider,
          isAuthenticated: true,
          isLoading: false,
        }),

      logout: () =>
        set({
          user: null,
          session: null,
          authProvider: null,
          isAuthenticated: false,
          isLoading: false,
        }),
    }),
    {
      name: "pearl-auth-storage",
      partialize: (state) => ({
        user: state.user,
        session: state.session,
        authProvider: state.authProvider,
        isAuthenticated: state.isAuthenticated,
      }),
    },
  ),
);
