"use client";

import { useProgress } from "@/lib/progress";

export function LessonCompleteButton({ lessonKey }: { lessonKey: string }) {
  const { hydrated, isLessonDone, toggleLesson } = useProgress();

  if (!hydrated) {
    return (
      <button
        type="button"
        disabled
        className="rounded-full border border-slate-700 bg-slate-800/50 px-4 py-2 text-sm font-medium text-slate-400"
      >
        Mark as done
      </button>
    );
  }

  const done = isLessonDone(lessonKey);

  return (
    <button
      type="button"
      onClick={() => toggleLesson(lessonKey)}
      aria-pressed={done}
      className={
        done
          ? "rounded-full border border-emerald-500/40 bg-emerald-500/10 px-4 py-2 text-sm font-medium text-emerald-300 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400"
          : "rounded-full border border-slate-700 bg-slate-800/50 px-4 py-2 text-sm font-medium text-slate-200 transition-colors hover:border-slate-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400"
      }
    >
      {done ? "Completed ✓" : "Mark as done"}
    </button>
  );
}
