import { create } from 'zustand';
import { persist } from 'zustand/middleware';
export interface User {
  email: string;
  name?: string;
}
interface AuthState {
  user: User | null;
  savedQuestions: string[];
  login: (email: string, name?: string) => void;
  logout: () => void;
  toggleSaveQuestion: (id: string) => void;
}
export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      savedQuestions: [],
      login: (email, name) => set({ user: { email, name: name || email.split('@')[0] } }),
      logout: () => set({ user: null }),
      toggleSaveQuestion: (id) =>
        set((state) => ({
          savedQuestions: state.savedQuestions.includes(id)
            ? state.savedQuestions.filter((qid) => qid !== id)
            : [...state.savedQuestions, id],
        })),
    }),
    {
      name: 'cybersankofa-auth-storage',
    }
  )
);