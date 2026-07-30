import Link from "next/link";
import type { Topic } from "@/content/types";
import { ACCENTS } from "@/lib/accents";

export function TopicCard({ topic }: { topic: Topic }) {
  const accent = ACCENTS[topic.accent];
  const lessonCount = topic.lessons.length;
  const practiceCount = topic.practice.length;

  const body = (
    <>
      <div className="flex items-start justify-between gap-3">
        <span className="text-3xl" aria-hidden="true">
          {topic.icon}
        </span>
        {topic.status === "coming-soon" && (
          <span className="rounded-full bg-slate-700/60 px-2.5 py-1 text-xs font-medium text-slate-300">
            Coming soon
          </span>
        )}
      </div>
      <h3 className="mt-3 text-lg font-semibold text-slate-100">{topic.title}</h3>
      <p className="mt-1 text-sm leading-relaxed text-slate-400">{topic.blurb}</p>
      <div className="mt-4 flex gap-4 text-xs text-slate-500">
        {topic.status === "ready" ? (
          <>
            <span>
              {lessonCount} lesson{lessonCount === 1 ? "" : "s"}
            </span>
            <span>
              {practiceCount} practice set{practiceCount === 1 ? "" : "s"}
            </span>
          </>
        ) : (
          <span>Planned for a future release</span>
        )}
      </div>
    </>
  );

  const baseClasses = `rounded-xl border border-slate-800 bg-slate-900/60 p-5 ring-1 ${accent.ring}`;

  if (topic.status === "ready") {
    return (
      <Link
        href={`/topics/${topic.slug}`}
        className={`${baseClasses} block transition-colors hover:border-slate-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400`}
      >
        {body}
      </Link>
    );
  }

  return (
    <div className={`${baseClasses} opacity-60`} aria-disabled="true">
      {body}
    </div>
  );
}
