import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { READY_TOPICS, getTopic } from "@/content/registry";
import { ACCENTS } from "@/lib/accents";

interface TopicPageProps {
  params: Promise<{ topic: string }>;
}

export function generateStaticParams() {
  return READY_TOPICS.map((topic) => ({ topic: topic.slug }));
}

export async function generateMetadata({ params }: TopicPageProps): Promise<Metadata> {
  const { topic: slug } = await params;
  const topic = getTopic(slug);
  if (!topic || topic.status !== "ready") return {};
  return {
    title: topic.title,
    description: topic.blurb,
  };
}

function DifficultyDots({ difficulty }: { difficulty: 1 | 2 | 3 }) {
  return (
    <span className="inline-flex gap-1" aria-label={`Difficulty ${difficulty} of 3`}>
      {[1, 2, 3].map((dot) => (
        <span
          key={dot}
          className={`h-1.5 w-1.5 rounded-full ${
            dot <= difficulty ? "bg-sky-400" : "bg-slate-700"
          }`}
        />
      ))}
    </span>
  );
}

export default async function TopicPage({ params }: TopicPageProps) {
  const { topic: slug } = await params;
  const topic = getTopic(slug);

  if (!topic || topic.status !== "ready") {
    notFound();
  }

  const accent = ACCENTS[topic.accent];

  return (
    <div className="space-y-10">
      <div>
        <div className="flex items-center gap-3">
          <span className="text-3xl" aria-hidden="true">
            {topic.icon}
          </span>
          <h1 className="text-2xl font-bold text-slate-50">{topic.title}</h1>
        </div>
        <p className="mt-2 max-w-2xl leading-relaxed text-slate-400">{topic.blurb}</p>

        {topic.prerequisites && topic.prerequisites.length > 0 && (
          <div className="mt-4 flex flex-wrap items-center gap-2 text-sm text-slate-400">
            <span>Prerequisites:</span>
            {topic.prerequisites.map((prereqSlug) => {
              const prereq = getTopic(prereqSlug);
              if (!prereq) return null;
              return (
                <Link
                  key={prereqSlug}
                  href={`/topics/${prereqSlug}`}
                  className={`rounded-full px-2.5 py-1 ring-1 transition-colors hover:opacity-80 ${accent.chip}`}
                >
                  {prereq.title}
                </Link>
              );
            })}
          </div>
        )}
      </div>

      <section className="space-y-3">
        <h2 className="text-lg font-semibold text-slate-100">Lessons</h2>
        <ol className="space-y-2">
          {topic.lessons.map((lesson, index) => (
            <li key={lesson.slug}>
              <Link
                href={`/topics/${topic.slug}/lessons/${lesson.slug}`}
                className="flex items-start gap-3 rounded-lg border border-slate-800 bg-slate-900/50 p-4 transition-colors hover:border-slate-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400"
              >
                <span className="mt-0.5 text-sm text-slate-500">{index + 1}.</span>
                <span className="flex-1">
                  <span className="block font-medium text-slate-100">{lesson.title}</span>
                  <span className="block text-sm text-slate-400">{lesson.summary}</span>
                </span>
                <span className="shrink-0 text-sm text-slate-500">{lesson.minutes} min</span>
              </Link>
            </li>
          ))}
        </ol>
      </section>

      <section className="space-y-3">
        <h2 className="text-lg font-semibold text-slate-100">Practice</h2>
        <ol className="space-y-2">
          {topic.practice.map((set) => (
            <li key={set.id}>
              <Link
                href={`/topics/${topic.slug}/practice/${set.id}`}
                className="flex items-center justify-between gap-3 rounded-lg border border-slate-800 bg-slate-900/50 p-4 transition-colors hover:border-slate-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400"
              >
                <span className="font-medium text-slate-100">{set.title}</span>
                <DifficultyDots difficulty={set.difficulty} />
              </Link>
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
}
