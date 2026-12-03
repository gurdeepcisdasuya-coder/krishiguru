import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import type { Locale } from './i18n';

interface PlannerEntry {
  id: string;
  cropSlug: string;
  cropName: string;
  plantingDate: string; // ISO
  emoji: string;
}

interface TaskItem {
  id: string;
  plannerId: string;
  title: string;
  dueDate: string;
  category: 'Irrigation' | 'Fertilizer' | 'Spray' | 'Other';
  completed: boolean;
}

interface AppState {
  // Locale
  locale: Locale;
  setLocale: (locale: Locale) => void;

  // Bookmarks
  bookmarkedCrops: string[];
  toggleBookmark: (slug: string) => void;

  // Planner
  plannerEntries: PlannerEntry[];
  addPlannerEntry: (entry: PlannerEntry) => void;
  removePlannerEntry: (id: string) => void;

  // Tasks
  tasks: TaskItem[];
  addTask: (task: TaskItem) => void;
  toggleTask: (id: string) => void;
  removeTasksForPlanner: (plannerId: string) => void;
}

export const useAppStore = create<AppState>()(
  persist(
    (set) => ({
      locale: 'en',
      setLocale: (locale) => set({ locale }),

      bookmarkedCrops: [],
      toggleBookmark: (slug) =>
        set((state) => ({
          bookmarkedCrops: state.bookmarkedCrops.includes(slug)
            ? state.bookmarkedCrops.filter((s) => s !== slug)
            : [...state.bookmarkedCrops, slug],
        })),

      plannerEntries: [],
      addPlannerEntry: (entry) =>
        set((state) => ({ plannerEntries: [...state.plannerEntries, entry] })),
      removePlannerEntry: (id) =>
        set((state) => ({
          plannerEntries: state.plannerEntries.filter((e) => e.id !== id),
        })),

      tasks: [],
      addTask: (task) => set((state) => ({ tasks: [...state.tasks, task] })),
      toggleTask: (id) =>
        set((state) => ({
          tasks: state.tasks.map((t) =>
            t.id === id ? { ...t, completed: !t.completed } : t,
          ),
        })),
      removeTasksForPlanner: (plannerId) =>
        set((state) => ({
          tasks: state.tasks.filter((t) => t.plannerId !== plannerId),
        })),
    }),
    {
      name: 'krishiguru-storage',
      storage: createJSONStorage(() =>
        typeof window !== 'undefined' ? window.localStorage : ({} as any),
      ),
    },
  ),
);