"use client";

import { useCallback, useEffect, useState } from "react";

const STORAGE_KEY = "mathrefresher:progress:v1";

export interface ProgressState {
  /** lessonKey() values, completed. */
  lessons: string[];
  /** key: `${topicSlug}/${setId}` */
  practice: Record<string, { attempts: number; correct: number; bestScore: number }>;
}

const EMPTY_STATE: ProgressState = {
  lessons: [],
  practice: {},
};

function loadState(): ProgressState {
  if (typeof window === "undefined") return EMPTY_STATE;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return EMPTY_STATE;
    const parsed = JSON.parse(raw);
    if (
      typeof parsed !== "object" ||
      parsed === null ||
      !Array.isArray(parsed.lessons) ||
      typeof parsed.practice !== "object" ||
      parsed.practice === null
    ) {
      return EMPTY_STATE;
    }
    return {
      lessons: parsed.lessons,
      practice: parsed.practice,
    };
  } catch {
    return EMPTY_STATE;
  }
}

function saveState(state: ProgressState): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // localStorage unavailable (private mode, quota, etc.) — ignore.
  }
}

export function useProgress() {
  const [progress, setProgress] = useState<ProgressState>(EMPTY_STATE);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setProgress(loadState());
    setHydrated(true);
  }, []);

  const isLessonDone = useCallback(
    (key: string) => progress.lessons.includes(key),
    [progress.lessons],
  );

  const toggleLesson = useCallback((key: string) => {
    setProgress((prev) => {
      const done = prev.lessons.includes(key);
      const lessons = done ? prev.lessons.filter((l) => l !== key) : [...prev.lessons, key];
      const next = { ...prev, lessons };
      saveState(next);
      return next;
    });
  }, []);

  const recordPractice = useCallback(
    (key: string, { correct, total }: { correct: number; total: number }) => {
      setProgress((prev) => {
        const existing = prev.practice[key] ?? { attempts: 0, correct: 0, bestScore: 0 };
        const score = total > 0 ? correct / total : 0;
        const nextEntry = {
          attempts: existing.attempts + 1,
          correct: existing.correct + correct,
          bestScore: Math.max(existing.bestScore, score),
        };
        const next = { ...prev, practice: { ...prev.practice, [key]: nextEntry } };
        saveState(next);
        return next;
      });
    },
    [],
  );

  const resetAll = useCallback(() => {
    setProgress(EMPTY_STATE);
    saveState(EMPTY_STATE);
  }, []);

  return { progress, hydrated, isLessonDone, toggleLesson, recordPractice, resetAll };
}
