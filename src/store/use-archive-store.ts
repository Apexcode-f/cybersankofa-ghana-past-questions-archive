import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { PAST_QUESTIONS, INITIAL_SUBJECTS, Question } from '@/data/mockArchive';
export type AcademicLevel = 'JHS' | 'SHS' | 'NOVDEC';
interface ArchiveState {
  questions: Question[];
  subjects: Record<AcademicLevel, string[]>;
  addQuestion: (question: Question) => void;
  updateQuestion: (id: string, updates: Partial<Question>) => void;
  deleteQuestion: (id: string) => void;
  addSubject: (level: AcademicLevel, name: string) => void;
  deleteSubject: (level: AcademicLevel, name: string) => void;
  resetArchive: () => void;
}
export const useArchiveStore = create<ArchiveState>()(
  persist(
    (set) => ({
      questions: PAST_QUESTIONS,
      subjects: INITIAL_SUBJECTS,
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
      addSubject: (level, name) =>
        set((state) => {
          const currentSubjects = state.subjects[level] || [];
          if (currentSubjects.includes(name)) return state;
          return {
            subjects: {
              ...state.subjects,
              [level]: [...currentSubjects, name].sort((a, b) => a.localeCompare(b)),
            },
          };
        }),
      deleteSubject: (level, name) =>
        set((state) => ({
          subjects: {
            ...state.subjects,
            [level]: (state.subjects[level] || []).filter((s) => s !== name),
          },
        })),
      resetArchive: () =>
        set(() => ({
          questions: PAST_QUESTIONS,
          subjects: INITIAL_SUBJECTS,
        })),
    }),
    {
      name: 'cybersankofa-archive-storage-v4',
      storage: createJSONStorage(() => localStorage),
      onRehydrateStorage: (state) => {
        console.log('[ARCHIVE] Rehydrating record library and subject registry...');
        return (rehydratedState, error) => {
          if (error) {
            console.error('[ARCHIVE] Synchronization failed.', error);
          } else if (rehydratedState) {
            console.log(`[ARCHIVE] Synchronized ${rehydratedState.questions.length} records and dynamic subjects.`);
          }
        };
      },
    }
  )
);