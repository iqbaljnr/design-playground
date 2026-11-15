import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export type WorkshopMode = 'open' | 'guided';

interface LearningState {
  completedChapters: string[];
  currentChapterId: string;
  currentSessionId: string;
  workshopMode: WorkshopMode;
  chapterMiniChecks: Record<string, Record<string, number>>;
  labVisits: string[];
  figmaExerciseCompleted: boolean;
  finalReflectionNote: string;

  setCurrentChapter: (chapterId: string) => void;
  setCurrentSession: (sessionId: string) => void;
  toggleChapterComplete: (chapterId: string) => void;
  markChapterComplete: (chapterId: string) => void;
  setWorkshopMode: (mode: WorkshopMode) => void;
  recordMiniCheckAnswer: (chapterId: string, questionId: string, optionIndex: number) => void;
  recordLabVisit: (toolId: string) => void;
  setFigmaExerciseCompleted: (done: boolean) => void;
  setFinalReflectionNote: (note: string) => void;
  resetAllProgress: () => void;
}

const INITIAL_STATE = {
  completedChapters: [] as string[],
  currentChapterId: 'chapter-01',
  currentSessionId: 'session-opening',
  workshopMode: 'open' as WorkshopMode,
  chapterMiniChecks: {} as Record<string, Record<string, number>>,
  labVisits: [] as string[],
  figmaExerciseCompleted: false,
  finalReflectionNote: '',
};

export const useLearningStore = create<LearningState>()(
  persist(
    (set) => ({
      ...INITIAL_STATE,

      setCurrentChapter: (chapterId) => set({ currentChapterId: chapterId }),

      setCurrentSession: (sessionId) => set({ currentSessionId: sessionId }),

      toggleChapterComplete: (chapterId) =>
        set((state) => {
          const exists = state.completedChapters.includes(chapterId);
          return {
            completedChapters: exists
              ? state.completedChapters.filter((id) => id !== chapterId)
              : [...state.completedChapters, chapterId],
          };
        }),

      markChapterComplete: (chapterId) =>
        set((state) => ({
          completedChapters: state.completedChapters.includes(chapterId)
            ? state.completedChapters
            : [...state.completedChapters, chapterId],
        })),

      setWorkshopMode: (mode) => set({ workshopMode: mode }),

      recordMiniCheckAnswer: (chapterId, questionId, optionIndex) =>
        set((state) => ({
          chapterMiniChecks: {
            ...state.chapterMiniChecks,
            [chapterId]: {
              ...(state.chapterMiniChecks[chapterId] ?? {}),
              [questionId]: optionIndex,
            },
          },
        })),

      recordLabVisit: (toolId) =>
        set((state) => ({
          labVisits: state.labVisits.includes(toolId)
            ? state.labVisits
            : [...state.labVisits, toolId],
        })),

      setFigmaExerciseCompleted: (done) => set({ figmaExerciseCompleted: done }),

      setFinalReflectionNote: (note) => set({ finalReflectionNote: note }),

      resetAllProgress: () => set({ ...INITIAL_STATE }),
    }),
    {
      name: 'design-playground-workshop-v2',
    }
  )
);
