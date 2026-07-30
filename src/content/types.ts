/**
 * Content contract for MathRefresher.
 *
 * Every topic (Fractions, Algebra, Logarithms, Trigonometry, Calculus, ...) is a
 * plain data object matching `Topic`. Adding a topic never requires touching a
 * route, a component, or the layout — only `src/content/registry.ts`.
 *
 * See README "Adding a topic".
 */

/** Deterministic random source handed to question generators. */
export interface Rng {
  /** Float in [0, 1). */
  next(): number;
  /** Integer in [min, max], inclusive. */
  int(min: number, max: number): number;
  /** Integer in [min, max] excluding 0. */
  nonZeroInt(min: number, max: number): number;
  /** Uniform pick from a non-empty array. */
  pick<T>(items: readonly T[]): T;
  /** Copy of `items` in random order. */
  shuffle<T>(items: readonly T[]): T[];
}

/**
 * A block of lesson body content. `text` fields may embed inline math between
 * single dollar signs, e.g. "the slope $m$ is rise over run".
 */
export type LessonBlock =
  | { kind: "text"; content: string }
  /** Centred display math. `tex` is raw KaTeX, no dollar signs. */
  | { kind: "math"; tex: string; caption?: string }
  | { kind: "callout"; tone: "tip" | "warn" | "key"; title?: string; content: string }
  /** Numbered walkthrough. */
  | { kind: "steps"; title?: string; steps: Step[] }
  /** Worked example: prompt then collapsible solution. */
  | { kind: "example"; prompt: string; solution: Step[] }
  /** Reference table, e.g. common log identities. */
  | { kind: "table"; headers: string[]; rows: string[][]; caption?: string };

/** One line of a walkthrough: prose, optional display math under it. */
export interface Step {
  text: string;
  tex?: string;
}

export interface Lesson {
  /** URL segment, kebab-case, unique within its topic. */
  slug: string;
  title: string;
  /** One sentence shown in the lesson list. */
  summary: string;
  /** Rough read time in minutes. */
  minutes: number;
  blocks: LessonBlock[];
}

export interface Question {
  /** Stable within a generated session; used as a React key. */
  id: string;
  /** Question text; may contain inline math between dollar signs. */
  prompt: string;
  /** Optional display math shown under the prompt. */
  tex?: string;
  /**
   * Multiple-choice options. Omit for free-response questions, which are
   * checked with `normalizeAnswer` against `answer` and `accepts`.
   */
  choices?: string[];
  /** Canonical correct answer. Must appear in `choices` when choices are given. */
  answer: string;
  /** Extra accepted spellings for free-response, e.g. ["0.5", "1/2"]. */
  accepts?: string[];
  /** Shown after the user answers, right or wrong. */
  explanation: Step[];
}

export interface PracticeSet {
  /** Stable id, unique within its topic — progress is keyed on it. */
  id: string;
  title: string;
  /** 1 = warm-up, 2 = standard, 3 = stretch. */
  difficulty: 1 | 2 | 3;
  /**
   * Builds one question. Must be pure: same `Rng` sequence in, same question
   * out. Never call Math.random here.
   */
  generate: (rng: Rng) => Question;
}

export type TopicStatus = "ready" | "coming-soon";

export interface Topic {
  /** URL segment, kebab-case, unique across the app. */
  slug: string;
  title: string;
  /** One sentence for the topic card. */
  blurb: string;
  /** Single emoji shown on the card. */
  icon: string;
  /**
   * Visual accent. Must be one of the keys in `src/lib/accents.ts` — Tailwind
   * cannot see dynamically built class names, so the mapping is explicit.
   */
  accent: AccentName;
  /** Sort order on the home page. Lower first. */
  order: number;
  /** `coming-soon` topics render on the roadmap and are not clickable. */
  status: TopicStatus;
  /** Slugs of topics worth doing first. */
  prerequisites?: string[];
  lessons: Lesson[];
  practice: PracticeSet[];
}

export type AccentName =
  | "sky"
  | "violet"
  | "emerald"
  | "amber"
  | "rose"
  | "cyan"
  | "indigo";
