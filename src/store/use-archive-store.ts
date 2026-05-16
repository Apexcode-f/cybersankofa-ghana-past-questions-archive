import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { PAST_QUESTIONS, Question } from '@/data/mockArchive';
interface ArchiveState {
  questions: Question[];
  addQuestion: (question: Question) => void;
  updateQuestion: (id: string, updates: Partial<Question>) => void;
  deleteQuestion: (id: string) => void;
  resetArchive: () => void;
}
export const useArchiveStore = create<ArchiveState>()(
  persist(
    (set) => ({
      questions: PAST_QUESTIONS,
      addQuestion: (question) =>
        set((state) => ({
          questions: [question, ...state.questions],
        })),
      updateQuestion: (id, updates) =>
        set((state) => ({
          questions: state.questions.map((q) =>
            q.id === id ? { ...q, ...updates } : q
          ),
        })),
      deleteQuestion: (id) =>
        set((state) => ({
          questions: state.questions.filter((q) => q.id !== id),
          // We don't automatically purge from saved questions here as that's in useAuthStore
        })),
      resetArchive: () =>
        set(() => ({
          questions: PAST_QUESTIONS,
        })),
    }),
    {
      name: 'cybersankofa-archive-storage-v3', // V3: 2024 High-Fidelity Expansion
      storage: createJSONStorage(() => localStorage),
      onRehydrateStorage: (state) => {
        // Log synchronization status for debugging production deployments
        console.log('[ARCHIVE] Rehydrating record library...');
        return (rehydratedState, error) => {
          if (error) {
            console.error('[ARCHIVE] Synchronization failed. Reverting to fallback dataset.', error);
            // Fallback is handled by the initial state if hydration fails
          } else if (rehydratedState) {
            console.log(`[ARCHIVE] Successfully synchronized ${rehydratedState.questions.length} records.`);
          }
        };
      },
    }
  )
);