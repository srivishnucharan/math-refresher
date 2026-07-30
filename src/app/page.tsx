import Link from "next/link";
import { READY_TOPICS, UPCOMING_TOPICS } from "@/content/registry";
import { TopicCard } from "@/components/TopicCard";

export default function Home() {
  const firstTopic = READY_TOPICS[0];

  return (
    <div className="space-y-16">
      <section className="space-y-6 py-8 text-center sm:py-12">
        <h1 className="text-3xl font-bold tracking-tight text-slate-50 sm:text-4xl">
          Refresh your maths, one topic at a time
        </h1>
        <p className="mx-auto max-w-xl text-balance leading-relaxed text-slate-400">
          Short lessons, worked examples, and self-checking practice for the school
          and college maths you half-remember.
        </p>
        {firstTopic && (
          <Link
            href={`/topics/${firstTopic.slug}`}
            className="inline-flex items-center gap-2 rounded-full bg-sky-500/10 px-6 py-3 text-sm font-semibold text-sky-300 ring-1 ring-sky-500/30 transition-colors hover:bg-sky-500/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400"
          >
            Start with {firstTopic.title}
          </Link>
        )}
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-slate-100">Topics</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          {READY_TOPICS.map((topic) => (
            <TopicCard key={topic.slug} topic={topic} />
          ))}
        </div>
      </section>

      {UPCOMING_TOPICS.length > 0 && (
        <section id="roadmap" className="space-y-4 scroll-mt-20">
          <h2 className="text-xl font-semibold text-slate-100">Coming soon</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            {UPCOMING_TOPICS.map((topic) => (
              <TopicCard key={topic.slug} topic={topic} />
            ))}
          </div>
        </section>
      )}

      <section className="grid gap-6 border-t border-slate-800 pt-10 sm:grid-cols-3">
        <div>
          <h3 className="font-semibold text-slate-100">1. Read</h3>
          <p className="mt-1 text-sm leading-relaxed text-slate-400">
            Focused lessons that rebuild the ideas, not just the formulas.
          </p>
        </div>
        <div>
          <h3 className="font-semibold text-slate-100">2. Practice</h3>
          <p className="mt-1 text-sm leading-relaxed text-slate-400">
            Self-checking questions generated fresh every time, with worked
            explanations.
          </p>
        </div>
        <div>
          <h3 className="font-semibold text-slate-100">3. Track</h3>
          <p className="mt-1 text-sm leading-relaxed text-slate-400">
            Progress is kept locally in your browser, no account needed.
          </p>
        </div>
      </section>
    </div>
  );
}
