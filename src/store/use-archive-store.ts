import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { PAST_QUESTIONS, Question } from '@/data/mockArchive';
interface ArchiveState {
  questions: Question[];
  addQuestion: (question: Question) => void;
  updateQuestion: (id: string, updates: Partial<Question>) => void;
  deleteQuestion: (id: string) => void;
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
        })),
    }),
    {
      name: 'cybersankofa-archive-storage-v2', // Bumped version for new schema support
    }
  )
);