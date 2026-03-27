import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { authService } from '../Utils/api';


export const useAuthStore = create(
  persist(
    (set, get) => ({
      user: null,
      isAuthenticated: false,
      isLoading: false,
      error: null,

      // Auth status initialization
      initAuth: async () => {
        const token = localStorage.getItem('token');
        if (!token) return;

        set({ isLoading: true });
        try {
          const user = await authService.getProfile();
          set({ user, isAuthenticated: true, isLoading: false });
        } catch (error) {
          localStorage.removeItem('token');
          set({ user: null, isAuthenticated: false, isLoading: false });
        }
      },

      login: async (email, password) => {
        set({ isLoading: true, error: null });
        try {
          const { token, user } = await authService.login(email, password);
          set({ user, isAuthenticated: true, isLoading: false });
          return { user };
        } catch (error) {
          const msg = error.response?.data?.error || 'Invalid email or password';
          set({ error: msg, isLoading: false });
          throw new Error(msg);
        }
      },

      register: async (userData) => {
        set({ isLoading: true, error: null });
        try {
          const { token, user } = await authService.register(userData);
          set({ user, isAuthenticated: true, isLoading: false });
          return { user };
        } catch (error) {
          const msg = error.response?.data?.error || 'Registration failed';
          set({ error: msg, isLoading: false });
          throw new Error(msg);
        }
      },

      logout: async () => {
        // Clear state immediately for responsive UI
        set({ user: null, isAuthenticated: false });
        try {
          await authService.logout();
        } catch (e) {
          // Errors already logged in authService
        }
      },

      loginWithGoogle: async (idToken) => {
        // Mock Google Login
        const mockGoogleUser = { id: 'g-' + Math.random(), name: 'Google User', email: 'google@example.com', plan: 'FREE' };
        set({ user: mockGoogleUser, isAuthenticated: true });
      },

      deleteAccount: async () => {
        set({ isLoading: true });
        try {
          await authService.deleteAccount();
          set({ user: null, isAuthenticated: false, isLoading: false });
          return true;
        } catch (error) {
          const msg = error.response?.data?.error || 'Failed to delete account';
          set({ error: msg, isLoading: false });
          throw new Error(msg);
        }
      },

      setLoading: (loading) => set({ isLoading: loading }),
      setError: (error) => set({ error }),
      setUser: (user) => set({ user, isAuthenticated: !!user }),
    }),
    {
      name: 'auth-storage',
    }
  )
);
