import type { PracticeSet, Question, Topic } from "@/content/types";

// ---------------------------------------------------------------------------
// Shared helpers
// ---------------------------------------------------------------------------

/** Prime factorisation as a map of prime -> exponent. Pure and deterministic. */
function factorize(value: number): Map<number, number> {
  const factors = new Map<number, number>();
  let remaining = value;
  let divisor = 2;
  while (divisor * divisor <= remaining) {
    while (remaining % divisor === 0) {
      factors.set(divisor, (factors.get(divisor) ?? 0) + 1);
      remaining /= divisor;
    }
    divisor += 1;
  }
  if (remaining > 1) {
    factors.set(remaining, (factors.get(remaining) ?? 0) + 1);
  }
  return factors;
}

/** Renders a prime-factor map as KaTeX, e.g. "2^{3}\times 3^{2}". */
function factorsToTex(factors: Map<number, number>): string {
  const primes = Array.from(factors.keys()).sort((a, b) => a - b);
  return primes.map((p) => `${p}^{${factors.get(p)}}`).join("\\times ");
}

function hcf(a: number, b: number): number {
  let x = a;
  let y = b;
  while (y !== 0) {
    [x, y] = [y, x % y];
  }
  return x;
}

function lcm(a: number, b: number): number {
  return (a * b) / hcf(a, b);
}

// ---------------------------------------------------------------------------
// Lessons
// ---------------------------------------------------------------------------

const primeFactorisationLesson = {
  slug: "hcf-lcm-by-prime-factorisation",
  title: "HCF and LCM by Prime Factorisation",
  summary: "HCF is the overlap of two numbers' prime factors; LCM is everything either one needs.",
  minutes: 6,
  blocks: [
    {
      kind: "text" as const,
      content:
        "HCF is the biggest thing that fits into both numbers. LCM is the smallest thing they both fit into. Getting the right one is usually the whole question.",
    },
    {
      kind: "steps" as const,
      title: "Factorise 72 and 120 into primes",
      steps: [
        { text: "Break each number down by repeated division." },
        { text: "72 splits into three 2s and two 3s.", tex: "72 = 2 \\times 2 \\times 2 \\times 3 \\times 3 = 2^{3} \\times 3^{2}" },
        { text: "120 splits into three 2s, one 3 and one 5.", tex: "120 = 2 \\times 2 \\times 2 \\times 3 \\times 5 = 2^{3} \\times 3^{1} \\times 5^{1}" },
      ],
    },
    {
      kind: "callout" as const,
      tone: "key" as const,
      title: "The rule",
      content:
        "HCF takes the common primes at their lowest power. LCM takes every prime that appears at all, each at its highest power.",
    },
    {
      kind: "example" as const,
      prompt: "Find the HCF and LCM of 72 and 120.",
      solution: [
        { text: "Only 2 and 3 are common to both factorisations, so HCF uses just those, at the smaller exponent each has.", tex: "\\text{HCF} = 2^{3} \\times 3^{1} = 24" },
        { text: "LCM uses every prime that shows up anywhere (2, 3 and 5), each at its largest exponent.", tex: "\\text{LCM} = 2^{3} \\times 3^{2} \\times 5^{1} = 360" },
      ],
    },
    {
      kind: "math" as const,
      tex: "\\text{HCF} \\times \\text{LCM} = a \\times b",
      caption: "For exactly two numbers a and b, HCF and LCM multiply back to the product of the numbers.",
    },
    {
      kind: "callout" as const,
      tone: "warn" as const,
      title: "Two numbers only",
      content:
        "Check it: $24 \\times 360 = 8640 = 72 \\times 120$. This identity is a useful cross-check, but it only holds for exactly two numbers — it does not extend to three or more.",
    },
  ],
};

const ladderAndEuclidLesson = {
  slug: "ladder-division-and-euclids-algorithm",
  title: "Ladder Division and Euclid's Algorithm",
  summary: "A faster layout for three or more numbers, and a factorisation-free method for large, awkward ones.",
  minutes: 7,
  blocks: [
    {
      kind: "text" as const,
      content:
        "Ladder division divides every number by a common prime, again and again, until nothing common is left. It's fastest when you have three or more numbers to compare at once — keep dividing while any two still share a factor, bringing the rest straight down unchanged.",
    },
    {
      kind: "steps" as const,
      title: "Ladder division for 72 and 120",
      steps: [
        { text: "Divide both by 2, three times in a row.", tex: "2 \\mid 72,\\,120 \\to 36,\\,60 \\qquad 2 \\mid 36,\\,60 \\to 18,\\,30 \\qquad 2 \\mid 18,\\,30 \\to 9,\\,15" },
        { text: "9 and 15 still share a factor of 3.", tex: "3 \\mid 9,\\,15 \\to 3,\\,5" },
        { text: "3 and 5 share nothing left — stop." },
      ],
    },
    {
      kind: "text" as const,
      content:
        "HCF is the product of the divisors used down the left column: $2 \\times 2 \\times 2 \\times 3 = 24$. LCM is that same HCF multiplied by whatever is left at the bottom of the ladder: $24 \\times 3 \\times 5 = 360$ — the same answer as prime factorisation, reached without writing out full exponents.",
    },
    {
      kind: "callout" as const,
      tone: "tip" as const,
      title: "Best when",
      content:
        "Ladder division shines with three or more numbers, since you can keep dividing every column at once instead of comparing separate factorisations.",
    },
    {
      kind: "text" as const,
      content:
        "Euclid's algorithm skips factorising altogether — useful for large or awkward numbers where breaking into primes is painful. Divide, keep the remainder, and repeat with the previous divisor and that remainder.",
    },
    {
      kind: "steps" as const,
      title: "HCF(1071, 462) by Euclid's algorithm",
      steps: [
        { text: "Divide the larger by the smaller and note the remainder.", tex: "1071 = 2 \\times 462 + 147" },
        { text: "Repeat with 462 and the remainder 147.", tex: "462 = 3 \\times 147 + 21" },
        { text: "Repeat with 147 and the remainder 21 — this time it divides exactly.", tex: "147 = 7 \\times 21 + 0" },
        { text: "The HCF is the last non-zero remainder.", tex: "\\text{HCF}(1071, 462) = 21" },
      ],
    },
    {
      kind: "example" as const,
      prompt: "Get the LCM of 1071 and 462 for free once you have the HCF.",
      solution: [
        { text: "Use the two-number identity: LCM equals the product of the numbers divided by the HCF.", tex: "\\text{LCM} = \\dfrac{1071 \\times 462}{21}" },
        { text: "Divide out.", tex: "\\text{LCM}(1071, 462) = 23562" },
      ],
    },
  ],
};

const choosingAndFractionsLesson = {
  slug: "choosing-hcf-or-lcm-and-fractions",
  title: "Choosing HCF or LCM, and Fractions",
  summary: "The wording of a question signals which one you need, plus the HCF/LCM rule for pairs of fractions.",
  minutes: 6,
  blocks: [
    {
      kind: "text" as const,
      content:
        "Most marks lost on HCF/LCM questions come from picking the wrong one, not from miscalculating. The wording is the clue.",
    },
    {
      kind: "table" as const,
      headers: ["Signal words", "Use"],
      rows: [
        ["greatest, largest, maximum, biggest possible size, split into equal groups, longest tape that measures both", "HCF"],
        ["least, smallest, minimum, meet again, ring together, next time both, smallest number divisible by", "LCM"],
      ],
      caption: "Which one does the question want?",
    },
    {
      kind: "example" as const,
      prompt: "Two bells ring every 12 and 18 minutes. When do they next ring together?",
      solution: [
        { text: "\"Ring together\" and \"next time both\" are LCM signal words." },
        { text: "12 = 2² × 3, 18 = 2 × 3², so LCM takes every prime at its highest power.", tex: "\\text{LCM}(12, 18) = 2^{2} \\times 3^{2} = 36" },
        { text: "The bells next ring together after 36 minutes." },
      ],
    },
    {
      kind: "example" as const,
      prompt: "Ribbons of 72 cm and 120 cm are cut into equal-length pieces, as long as possible, with none wasted.",
      solution: [
        { text: "\"Longest\" that measures both exactly is an HCF signal." },
        { text: "From the earlier factorisation, the overlap of 72 and 120 is $2^3 \\times 3$.", tex: "\\text{HCF}(72, 120) = 24" },
        { text: "The longest piece length is 24 cm." },
      ],
    },
    {
      kind: "callout" as const,
      tone: "tip" as const,
      title: "Rule of thumb",
      content: "Cutting things up into equal pieces points to HCF. Cycles coming back into step point to LCM.",
    },
    {
      kind: "callout" as const,
      tone: "key" as const,
      title: "Facts and edge cases",
      content:
        "Co-prime numbers have HCF 1 and LCM equal to their product (8 and 15 → HCF 1, LCM 120). If $a$ divides $b$, then HCF $= a$ and LCM $= b$ (6 and 24 → HCF 6, LCM 24). HCF is always at most both numbers, and LCM is always at least both — and the HCF always divides the LCM.",
    },
    {
      kind: "text" as const,
      content:
        "For a pair of fractions, HCF and LCM work on numerators and denominators separately: the HCF of the fractions is the HCF of the numerators over the LCM of the denominators, and the LCM of the fractions is the LCM of the numerators over the HCF of the denominators.",
    },
    {
      kind: "example" as const,
      prompt: "Find the HCF of $\\dfrac{2}{3}$ and $\\dfrac{8}{9}$.",
      solution: [
        { text: "Take the HCF of the numerators over the LCM of the denominators.", tex: "\\text{HCF}\\!\\left(\\dfrac{2}{3}, \\dfrac{8}{9}\\right) = \\dfrac{\\text{HCF}(2,8)}{\\text{LCM}(3,9)}" },
        { text: "HCF(2, 8) = 2 and LCM(3, 9) = 9.", tex: "= \\dfrac{2}{9}" },
      ],
    },
  ],
};

// ---------------------------------------------------------------------------
// Practice: hcf-lcm
// ---------------------------------------------------------------------------

const HCF_LCM_PAIRS: [number, number][] = [
  [72, 120],
  [36, 48],
  [18, 24],
  [24, 36],
  [28, 42],
  [45, 60],
  [16, 40],
  [50, 75],
  [30, 45],
  [56, 84],
  [20, 30],
  [27, 63],
  [32, 48],
  [24, 60],
  [15, 25],
];

const hcfLcm: PracticeSet = {
  id: "hcf-lcm",
  title: "HCF or LCM of two numbers",
  difficulty: 2,
  generate(rng): Question {
    const [a, b] = rng.pick(HCF_LCM_PAIRS);
    const op = rng.pick(["hcf", "lcm"] as const);
    const factorsA = factorize(a);
    const factorsB = factorize(b);
    const texA = factorsToTex(factorsA);
    const texB = factorsToTex(factorsB);

    if (op === "hcf") {
      const answer = hcf(a, b);
      return {
        id: `hcf-lcm-hcf-${a}-${b}`,
        prompt: `Find the HCF of $${a}$ and $${b}$.`,
        answer: String(answer),
        explanation: [
          { text: `Factorise both numbers into primes.`, tex: `${a} = ${texA} \\qquad ${b} = ${texB}` },
          { text: `HCF takes the common primes at their lowest power.` },
          { text: `HCF(${a}, ${b}) = ${answer}.`, tex: `\\text{HCF}(${a}, ${b}) = ${answer}` },
        ],
      };
    }

    const answer = lcm(a, b);
    return {
      id: `hcf-lcm-lcm-${a}-${b}`,
      prompt: `Find the LCM of $${a}$ and $${b}$.`,
      answer: String(answer),
      explanation: [
        { text: `Factorise both numbers into primes.`, tex: `${a} = ${texA} \\qquad ${b} = ${texB}` },
        { text: `LCM takes every prime at its highest power.` },
        { text: `LCM(${a}, ${b}) = ${answer}.`, tex: `\\text{LCM}(${a}, ${b}) = ${answer}` },
      ],
    };
  },
};

// ---------------------------------------------------------------------------
// Topic
// ---------------------------------------------------------------------------

export const hcfAndLcm: Topic = {
  slug: "hcf-and-lcm",
  title: "HCF & LCM",
  blurb: "Finding the highest common factor and lowest common multiple by prime factorisation, ladder division, and Euclid's algorithm.",
  icon: "🧩",
  accent: "sky",
  order: 100,
  status: "ready",
  prerequisites: ["divisibility-rules"],
  lessons: [primeFactorisationLesson, ladderAndEuclidLesson, choosingAndFractionsLesson],
  practice: [hcfLcm],
};
