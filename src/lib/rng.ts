import type { Rng } from "@/content/types";

/**
 * mulberry32 — small, fast, deterministic PRNG. Practice sessions seed it from
 * a session id so a question set can be replayed exactly (useful for "review
 * this session" and for testing generators).
 */
export function createRng(seed: number): Rng {
  let state = seed >>> 0;

  const next = () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = state;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };

  const int = (min: number, max: number) => min + Math.floor(next() * (max - min + 1));

  return {
    next,
    int,
    nonZeroInt(min, max) {
      let value = int(min, max);
      while (value === 0) value = int(min, max);
      return value;
    },
    pick(items) {
      return items[int(0, items.length - 1)];
    },
    shuffle(items) {
      const copy = [...items];
      for (let i = copy.length - 1; i > 0; i--) {
        const j = int(0, i);
        [copy[i], copy[j]] = [copy[j], copy[i]];
      }
      return copy;
    },
  };
}

/** Seed derived from the clock, for a fresh practice session. */
export function randomSeed(): number {
  return (Date.now() ^ (Math.random() * 0xffffffff)) >>> 0;
}
