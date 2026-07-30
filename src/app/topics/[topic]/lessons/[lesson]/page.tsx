import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { READY_TOPICS, getLesson, lessonKey } from "@/content/registry";
import { LessonBlocks } from "@/components/LessonBlocks";
import { LessonCompleteButton } from "@/components/LessonCompleteButton";

interface LessonPageProps {
  params: Promise<{ topic: string; lesson: string }>;
}

export function generateStaticParams() {
  return READY_TOPICS.flatMap((topic) =>
    topic.lessons.map((lesson) => ({ topic: topic.slug, lesson: lesson.slug })),
  );
}

export async function generateMetadata({ params }: LessonPageProps): Promise<Metadata> {
  const { topic: topicSlug, lesson: lessonSlug } = await params;
  const result = getLesson(topicSlug, lessonSlug);
  if (!result) return {};
  return {
    title: result.lesson.title,
    description: result.lesson.summary,
  };
}

export default async function LessonPage({ params }: LessonPageProps) {
  const { topic: topicSlug, lesson: lessonSlug } = await params;
  const result = getLesson(topicSlug, lessonSlug);

  if (!result) {
    notFound();
  }

  const { topic, lesson, previous, next } = result;

  return (
    <div className="space-y-8">
      <nav className="text-sm text-slate-500" aria-label="Breadcrumb">
        <Link href="/" className="hover:text-slate-300">
          Home
        </Link>{" "}
        /{" "}
        <Link href={`/topics/${topic.slug}`} className="hover:text-slate-300">
          {topic.title}
        </Link>{" "}
        / <span className="text-slate-300">{lesson.title}</span>
      </nav>

      <div>
        <h1 className="text-2xl font-bold text-slate-50">{lesson.title}</h1>
        <p className="mt-2 text-slate-400">{lesson.summary}</p>
      </div>

      <div className="prose-lesson">
        <LessonBlocks blocks={lesson.blocks} />
      </div>

      <div className="flex items-center justify-between border-t border-slate-800 pt-6">
        <LessonCompleteButton lessonKey={lessonKey(topic.slug, lesson.slug)} />
      </div>

      <nav className="flex items-center justify-between gap-4 text-sm">
        {previous ? (
          <Link
            href={`/topics/${topic.slug}/lessons/${previous.slug}`}
            className="rounded-lg border border-slate-800 px-4 py-2 text-slate-300 transition-colors hover:border-slate-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400"
          >
            ← {previous.title}
          </Link>
        ) : (
          <span />
        )}
        {next ? (
          <Link
            href={`/topics/${topic.slug}/lessons/${next.slug}`}
            className="rounded-lg border border-slate-800 px-4 py-2 text-slate-300 transition-colors hover:border-slate-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400"
          >
            {next.title} →
          </Link>
        ) : (
          <span />
        )}
      </nav>
    </div>
  );
}
