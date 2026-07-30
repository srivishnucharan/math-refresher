import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { READY_TOPICS, getPracticeSet } from "@/content/registry";
import { PracticeSession } from "@/components/PracticeSession";

interface PracticePageProps {
  params: Promise<{ topic: string; set: string }>;
}

export function generateStaticParams() {
  return READY_TOPICS.flatMap((topic) =>
    topic.practice.map((set) => ({ topic: topic.slug, set: set.id })),
  );
}

export async function generateMetadata({ params }: PracticePageProps): Promise<Metadata> {
  const { topic: topicSlug, set: setId } = await params;
  const result = getPracticeSet(topicSlug, setId);
  if (!result) return {};
  return {
    title: `${result.set.title} · ${result.topic.title} practice`,
  };
}

export default async function PracticePage({ params }: PracticePageProps) {
  const { topic: topicSlug, set: setId } = await params;
  const result = getPracticeSet(topicSlug, setId);

  if (!result) {
    notFound();
  }

  const { topic, set } = result;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-50">{set.title}</h1>
        <p className="mt-1 text-sm text-slate-400">{topic.title} practice</p>
      </div>
      <PracticeSession topicSlug={topic.slug} setId={set.id} />
    </div>
  );
}
