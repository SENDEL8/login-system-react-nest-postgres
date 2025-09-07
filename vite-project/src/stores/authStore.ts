import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface User {
  id: string;
  name: string;
  email: string;
  // Agrega más campos según tu modelo
}

interface AuthState {
  user: User | null;
  token: string | null;
  permissions: string[];
  login: (user: User, token: string, permissions: string[]) => void;
  logout: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      token: null,
      permissions: [],
      login: (user, token, permissions) => {
        set({ user, token, permissions });
      },
      logout: () => {
        set({ user: null, token: null, permissions: [] });
      },
    }),
    {
      name: 'auth-storage', // clave en localStorage
    }
  )
);
