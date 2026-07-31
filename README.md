# MathRefresher

A calm, dark study site for refreshing school and college maths — short
lessons, worked examples, and self-checking practice with progress kept
locally in your browser.

**Live:** <https://math-refresher.vercel.app>

## What it is

MathRefresher is a set of short lessons paired with practice sessions that
generate fresh, randomized questions every time. There's no backend and no
account: progress is tracked with `localStorage` only.

Most of the content is a port of a 13-sheet "Maths Basics" quick-reference
deck, kept in the deck's own order and using its own methods — including the
Vedic ones (Nikhilam, Ūrdhva-Tiryagbhyām, Ekādhikena Pūrvena) and casting out
nines for checking.

Available now, in sheet order:

| # | Topic | | # | Topic |
|---|---|---|---|---|
| 01 | Fast Addition | | 08 | Exponents & Roots |
| 02 | Fast Subtraction | | 09 | Squares, Square Roots & Cube Roots |
| 03 | Fast Multiplication | | 10 | HCF & LCM |
| 04 | Fast Division | | 11 | Percentages |
| 05 | Divisibility Rules | | 12 | Mensuration — Area & Perimeter |
| 06 | The Number System | | 13 | Triangles |
| 07 | Fractions & Decimals | | | |

Plus two topics outside the deck: **Algebra Basics** and **Logarithms**.

On the roadmap (registered as `coming-soon` topics, so they already appear on
the home page): **Trigonometry**, **Calculus**, **Statistics**.

## Stack

- [Next.js 16](https://nextjs.org/) (App Router, React 19, TypeScript)
- [Tailwind CSS v4](https://tailwindcss.com/) (CSS-first config, no
  `tailwind.config.js`)
- [KaTeX](https://katex.org/) for math rendering

## Quickstart

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Other scripts:

```bash
npm run build     # production build
npm run start     # run the production build
npm run lint      # eslint
npm run typecheck # tsc --noEmit
```

CI runs `typecheck`, `lint` and `build` on every push and pull request.

## Project layout

```
src/
  app/                    routes (App Router)
    topics/[topic]/                     topic overview
    topics/[topic]/lessons/[lesson]/    a single lesson
    topics/[topic]/practice/[set]/      a practice session
  components/             UI components (Tex, LessonBlocks, PracticeSession, ...)
  content/
    types.ts              the content contract (Topic, Lesson, Question, ...)
    registry.ts            registers every topic — the only file routes read from
    topics/<slug>.ts        one file per topic, each exporting a Topic
  lib/
    accents.ts             per-topic Tailwind color tokens
    answers.ts              normalizes and checks free-response answers
    progress.ts              localStorage-backed progress hook
    rng.ts                    deterministic PRNG used by practice generators
```

## Adding a topic

Topics are plain data — adding one never requires touching a route, a
component, or the layout.

1. Create `src/content/topics/<slug>.ts` exporting a `Topic` (see
   `src/content/types.ts` for the shape):

   ```ts
   import type { Topic } from "../types";

   export const myTopic: Topic = {
     slug: "my-topic",
     title: "My Topic",
     blurb: "One sentence for the topic card.",
     icon: "📐",
     accent: "sky", // must be a key in src/lib/accents.ts
     order: 100,
     status: "ready", // or "coming-soon"
     lessons: [
       {
         slug: "intro",
         title: "Introduction",
         summary: "One sentence for the lesson list.",
         minutes: 5,
         blocks: [{ kind: "text", content: "Welcome to $my\\ topic$." }],
       },
     ],
     practice: [
       // see "Adding a practice generator" below
     ],
   };
   ```

2. Register it in `src/content/registry.ts`: import it and add it to the
   `TOPICS` array.

3. Done. `READY_TOPICS`, the home page grid, the roadmap section, static
   params for every route, and progress tracking all pick it up automatically.

## Adding a practice generator

A `PracticeSet` looks like:

```ts
{
  id: "warmup",
  title: "Warm-up",
  difficulty: 1, // 1 = warm-up, 2 = standard, 3 = stretch
  generate: (rng) => {
    const a = rng.int(2, 12);
    const b = rng.nonZeroInt(2, 12);
    return {
      id: `warmup-${a}-${b}`,
      prompt: `What is $${a} \\times ${b}$?`,
      answer: String(a * b),
      explanation: [{ text: `${a} times ${b} is ${a * b}.` }],
    };
  },
}
```

Rules for `generate`:

- **Must be pure.** The same `Rng` call sequence must always produce the same
  question — this is what lets a session be reproduced from its seed.
- **Only use the injected `Rng`.** Never call `Math.random` directly; use
  `rng.next()`, `rng.int()`, `rng.nonZeroInt()`, `rng.pick()`, and
  `rng.shuffle()` instead.
- Give each generated `Question` a stable-enough `id` for the current session
  (it's used as a React key).
- For multiple-choice questions, put the correct value in both `choices` and
  `answer`. Shuffle order is the generator's job — components render
  `choices` in the order given.
- For free-response questions, list alternate accepted spellings (e.g.
  `"0.5"`, `".5"`) in `accepts`.

## Deploy to Vercel

This is a standard Next.js app — push to a Git repo and
[import it on Vercel](https://vercel.com/new), or run `vercel deploy` from the
CLI. No environment variables or backend services are required.
