import type { Topic } from "./types";

// Ported from the "Maths Basics — 13 Sheets" quick-reference deck, in sheet order.
import { fastAddition } from "./topics/fast-addition";
import { fastSubtraction } from "./topics/fast-subtraction";
import { fastMultiplication } from "./topics/fast-multiplication";
import { fastDivision } from "./topics/fast-division";
import { divisibilityRules } from "./topics/divisibility-rules";
import { numberSystem } from "./topics/number-system";
import { fractions } from "./topics/fractions";
import { exponentsAndRoots } from "./topics/exponents-and-roots";
import { squaresAndRoots } from "./topics/squares-and-roots";
import { hcfAndLcm } from "./topics/hcf-and-lcm";
import { percentages } from "./topics/percentages";
import { mensuration } from "./topics/mensuration";
import { triangles } from "./topics/triangles";

// Topics beyond the reference deck.
import { algebraBasics } from "./topics/algebra-basics";
import { logarithms } from "./topics/logarithms";
import { trigonometry } from "./topics/trigonometry";
import { calculus } from "./topics/calculus";
import { statistics } from "./topics/statistics";

/**
 * The single place a new topic is registered. Add the import above and the
 * entry below — routes, cards, sitemap and progress tracking pick it up with no
 * other change. See README "Adding a topic".
 */
export const TOPICS: Topic[] = [
  fastAddition,
  fastSubtraction,
  fastMultiplication,
  fastDivision,
  divisibilityRules,
  numberSystem,
  fractions,
  algebraBasics,
  exponentsAndRoots,
  squaresAndRoots,
  hcfAndLcm,
  percentages,
  mensuration,
  triangles,
  logarithms,
  trigonometry,
  calculus,
  statistics,
].sort((a, b) => a.order - b.order);

export const READY_TOPICS = TOPICS.filter((t) => t.status === "ready");
export const UPCOMING_TOPICS = TOPICS.filter((t) => t.status === "coming-soon");

export function getTopic(slug: string): Topic | undefined {
  return TOPICS.find((t) => t.slug === slug);
}

export function getLesson(topicSlug: string, lessonSlug: string) {
  const topic = getTopic(topicSlug);
  const lesson = topic?.lessons.find((l) => l.slug === lessonSlug);
  if (!topic || !lesson) return undefined;
  const index = topic.lessons.indexOf(lesson);
  return {
    topic,
    lesson,
    previous: topic.lessons[index - 1],
    next: topic.lessons[index + 1],
  };
}

export function getPracticeSet(topicSlug: string, setId: string) {
  const topic = getTopic(topicSlug);
  const set = topic?.practice.find((p) => p.id === setId);
  if (!topic || !set) return undefined;
  return { topic, set };
}

/** Every lesson id in the app, used for the progress denominator. */
export function totalLessonCount(): number {
  return READY_TOPICS.reduce((sum, t) => sum + t.lessons.length, 0);
}

/** Progress keys are `topicSlug/lessonSlug`. */
export function lessonKey(topicSlug: string, lessonSlug: string): string {
  return `${topicSlug}/${lessonSlug}`;
}
