import type { Question, Rng, Topic } from "@/content/types";

// ---------------------------------------------------------------------------
// Local helpers (kept private to this file — no shared util dependency).
// ---------------------------------------------------------------------------

function gcd(a: number, b: number): number {
  a = Math.abs(a);
  b = Math.abs(b);
  while (b) {
    [a, b] = [b, a % b];
  }
  return a || 1;
}

/** Reduce num/den to lowest terms, keeping the sign on the numerator. */
function reduceFraction(num: number, den: number): { num: number; den: number } {
  if (den < 0) {
    num = -num;
    den = -den;
  }
  const g = gcd(num, den);
  return { num: num / g, den: den / g };
}

/** Format a reduced fraction as the canonical answer string, plus accepts. */
function fractionAnswer(num: number, den: number): { answer: string; accepts?: string[] } {
  if (den === 1) {
    return { answer: String(num), accepts: [String(num), `${num}/1`] };
  }
  return { answer: `${num}/${den}` };
}

// ---------------------------------------------------------------------------
// Lessons
// ---------------------------------------------------------------------------

const whatIsAFraction = {
  slug: "what-is-a-fraction",
  title: "What Is a Fraction?",
  summary: "Numerator, denominator, equivalent fractions, and simplifying with the GCD",
  minutes: 6,
  blocks: [
    {
      kind: "text" as const,
      content:
        "A fraction is just a division written on hold. $\\frac{a}{b}$ means $a$ things split into $b$ equal groups, or equivalently $a \\div b$. The top number, $a$, is the numerator — how many parts you have. The bottom number, $b$, is the denominator — how many parts make up a whole.",
    },
    {
      kind: "math" as const,
      tex: "\\frac{\\text{numerator}}{\\text{denominator}} = \\text{numerator} \\div \\text{denominator}",
      caption: "the fraction bar is a division sign",
    },
    {
      kind: "text" as const,
      content:
        "Multiply or divide the numerator and denominator by the same non-zero number and the value of the fraction does not change — you are just cutting the same pie into smaller or larger slices. Fractions related this way are called equivalent.",
    },
    {
      kind: "math" as const,
      tex: "\\frac{1}{2} = \\frac{1 \\times 2}{2 \\times 2} = \\frac{2}{4} = \\frac{1 \\times 3}{2 \\times 3} = \\frac{3}{6}",
    },
    {
      kind: "callout" as const,
      tone: "tip" as const,
      title: "Simplifying with the GCD",
      content:
        "To write a fraction in lowest terms, divide both numerator and denominator by their greatest common divisor (GCD) — the largest number that divides both exactly. Once the GCD is 1, you are done.",
    },
    {
      kind: "steps" as const,
      title: "Simplify $\\frac{18}{24}$",
      steps: [
        { text: "List the factors of 18 and 24, or use the Euclidean algorithm.", tex: "\\gcd(18, 24) = 6" },
        { text: "Divide numerator and denominator by 6." , tex: "\\frac{18}{24} = \\frac{18 \\div 6}{24 \\div 6} = \\frac{3}{4}" },
        { text: "3 and 4 share no common factor besides 1, so $\\frac{3}{4}$ is fully reduced." },
      ],
    },
    {
      kind: "text" as const,
      content:
        "A fraction where the numerator is smaller than the denominator, like $\\frac{3}{4}$, is called proper. When the numerator is larger, like $\\frac{17}{5}$, it is improper, and it is often clearer written as a mixed number: a whole number plus a proper fraction.",
    },
    {
      kind: "example" as const,
      prompt: "Convert $\\frac{17}{5}$ to a mixed number.",
      solution: [
        { text: "Divide 17 by 5: it goes in 3 whole times, with a remainder.", tex: "17 = 5 \\times 3 + 2" },
        { text: "The whole part is the quotient, the fractional part is the remainder over the original denominator.", tex: "\\frac{17}{5} = 3\\frac{2}{5}" },
      ],
    },
    {
      kind: "callout" as const,
      tone: "warn" as const,
      title: "Common mistake",
      content:
        "An improper fraction is not wrong — $\\frac{17}{5}$ and $3\\frac{2}{5}$ are the same number. Improper form is usually easier for calculation; mixed form is usually easier to read.",
    },
  ],
};

const addingAndSubtracting = {
  slug: "adding-and-subtracting",
  title: "Adding and Subtracting Fractions",
  summary: "Common denominators, the LCM, and why you can't just add the bottoms",
  minutes: 7,
  blocks: [
    {
      kind: "text" as const,
      content:
        "The numerator only means something relative to its denominator: it counts pieces of a specific size. You can add or subtract numerators directly only once both fractions describe pieces of the same size — the same denominator.",
    },
    {
      kind: "callout" as const,
      tone: "warn" as const,
      title: "You cannot add denominators",
      content:
        "$\\frac{a}{b} + \\frac{c}{d} \\ne \\frac{a+c}{b+d}$. Adding the bottoms mixes up pieces of two different sizes into a meaningless total.",
    },
    {
      kind: "math" as const,
      tex: "\\frac{1}{2} + \\frac{1}{3} \\ne \\frac{2}{5}, \\qquad \\frac{1}{2} + \\frac{1}{3} = \\frac{5}{6}",
      caption: "half plus a third is more than a half, but $\\frac{2}{5}$ is less than a half",
    },
    {
      kind: "text" as const,
      content:
        "The fix is to rewrite both fractions over a common denominator first. Any common multiple of the two denominators works, but the least common multiple (LCM) keeps the numbers smallest. Multiply each fraction's top and bottom by whatever turns its denominator into the LCM.",
    },
    {
      kind: "steps" as const,
      title: "Add $\\frac{1}{4} + \\frac{5}{6}$",
      steps: [
        { text: "Find the LCM of the denominators 4 and 6.", tex: "\\operatorname{lcm}(4, 6) = 12" },
        { text: "Rewrite both fractions with denominator 12.", tex: "\\frac{1}{4} = \\frac{3}{12}, \\quad \\frac{5}{6} = \\frac{10}{12}" },
        { text: "Add the numerators and keep the denominator.", tex: "\\frac{3}{12} + \\frac{10}{12} = \\frac{13}{12} = 1\\frac{1}{12}" },
      ],
    },
    {
      kind: "text" as const,
      content:
        "Subtraction works the same way: find a common denominator, then subtract numerators. Watch the order — $\\frac{a}{b} - \\frac{c}{d}$ is not the same as $\\frac{c}{d} - \\frac{a}{b}$.",
    },
    {
      kind: "example" as const,
      prompt: "Subtract $\\frac{7}{10} - \\frac{1}{4}$.",
      solution: [
        { text: "The LCM of 10 and 4 is 20.", tex: "\\frac{7}{10} = \\frac{14}{20}, \\quad \\frac{1}{4} = \\frac{5}{20}" },
        { text: "Subtract the numerators.", tex: "\\frac{14}{20} - \\frac{5}{20} = \\frac{9}{20}" },
      ],
    },
    {
      kind: "callout" as const,
      tone: "tip" as const,
      title: "Mixed-number addition",
      content:
        "Either convert every mixed number to an improper fraction first and add as usual, or add whole parts and fractional parts separately — but if the fractional parts add to more than one whole, carry that whole into the total.",
    },
    {
      kind: "example" as const,
      prompt: "Add $2\\frac{3}{4} + 1\\frac{1}{2}$.",
      solution: [
        { text: "Add the whole parts and the fractional parts separately.", tex: "(2 + 1) + \\left(\\frac{3}{4} + \\frac{2}{4}\\right) = 3 + \\frac{5}{4}" },
        { text: "$\\frac{5}{4}$ is more than one whole, so carry.", tex: "3 + 1\\frac{1}{4} = 4\\frac{1}{4}" },
      ],
    },
  ],
};

const multiplyingDividingAndDecimals = {
  slug: "multiplying-dividing-and-decimals",
  title: "Multiplying, Dividing, and Decimals",
  summary: "Multiply straight across, divide by the reciprocal, and convert to decimals and percents",
  minutes: 7,
  blocks: [
    {
      kind: "text" as const,
      content:
        "Multiplying fractions needs no common denominator. Multiply the numerators together, multiply the denominators together, and simplify.",
    },
    {
      kind: "math" as const,
      tex: "\\frac{a}{b} \\times \\frac{c}{d} = \\frac{a \\times c}{b \\times d}",
    },
    {
      kind: "example" as const,
      prompt: "Multiply $\\frac{2}{3} \\times \\frac{9}{10}$.",
      solution: [
        { text: "Multiply straight across.", tex: "\\frac{2}{3} \\times \\frac{9}{10} = \\frac{18}{30}" },
        { text: "Simplify by the GCD, 6.", tex: "\\frac{18}{30} = \\frac{3}{5}" },
      ],
    },
    {
      kind: "callout" as const,
      tone: "tip" as const,
      title: "Cancel before you multiply",
      content:
        "You can cancel a common factor between any numerator and any denominator before multiplying — it gives the same answer with smaller numbers. In $\\frac{2}{3} \\times \\frac{9}{10}$, the 3 and the 9 share a factor of 3, and the 2 and the 10 share a factor of 2.",
    },
    {
      kind: "text" as const,
      content:
        "Dividing by a fraction means asking how many of that size fit into what you have, which is the same as multiplying by the fraction flipped upside down — its reciprocal. Dividing by $\\frac{c}{d}$ and multiplying by $\\frac{d}{c}$ always give the same result.",
    },
    {
      kind: "math" as const,
      tex: "\\frac{a}{b} \\div \\frac{c}{d} = \\frac{a}{b} \\times \\frac{d}{c}",
    },
    {
      kind: "steps" as const,
      title: "Divide $\\frac{2}{3} \\div \\frac{5}{9}$",
      steps: [
        { text: "Flip the second fraction and multiply instead.", tex: "\\frac{2}{3} \\div \\frac{5}{9} = \\frac{2}{3} \\times \\frac{9}{5}" },
        { text: "Multiply straight across.", tex: "\\frac{2}{3} \\times \\frac{9}{5} = \\frac{18}{15}" },
        { text: "Simplify by the GCD, 3.", tex: "\\frac{18}{15} = \\frac{6}{5} = 1\\frac{1}{5}" },
      ],
    },
    {
      kind: "text" as const,
      content:
        "A fraction, a decimal, and a percent can all describe the same value. Divide numerator by denominator to get the decimal; multiply the decimal by 100 to get the percent.",
    },
    {
      kind: "table" as const,
      headers: ["Fraction", "Decimal", "Percent"],
      rows: [
        ["1/2", "0.5", "50%"],
        ["1/4", "0.25", "25%"],
        ["3/4", "0.75", "75%"],
        ["1/5", "0.2", "20%"],
        ["1/3", "0.333…", "33.3%…"],
      ],
      caption: "fraction, decimal, and percent forms of the same value",
    },
    {
      kind: "callout" as const,
      tone: "key" as const,
      title: "Quick shortcut",
      content:
        "To turn a decimal into a percent, move the decimal point two places right and add a percent sign; to turn a percent into a decimal, move it two places left and drop the sign.",
    },
  ],
};

// ---------------------------------------------------------------------------
// Practice: fractions-simplify
// ---------------------------------------------------------------------------

function generateSimplify(rng: Rng): Question {
  let a = 1;
  let b = 1;
  do {
    a = rng.int(1, 12);
    b = rng.int(1, 9);
  } while (gcd(a, b) !== 1);

  const k = rng.int(2, 9);
  const n = a * k;
  const d = b * k;
  const g = gcd(n, d);
  const { answer, accepts } = fractionAnswer(a, b);

  return {
    id: `simplify-${n}-${d}`,
    prompt: `Simplify $\\frac{${n}}{${d}}$ to lowest terms.`,
    answer,
    accepts,
    explanation: [
      { text: `Find the greatest common divisor of ${n} and ${d}.`, tex: `\\gcd(${n}, ${d}) = ${g}` },
      {
        text: `Divide numerator and denominator by ${g}.`,
        tex: `\\frac{${n}}{${d}} = \\frac{${n} \\div ${g}}{${d} \\div ${g}} = \\frac{${a}}{${b}}`,
      },
      ...(b === 1
        ? [{ text: `A denominator of 1 means the fraction is just the whole number ${a}.` }]
        : []),
    ],
  };
}

// ---------------------------------------------------------------------------
// Practice: fractions-arithmetic
// ---------------------------------------------------------------------------

function generateArithmetic(rng: Rng): Question {
  const a1 = rng.int(1, 9);
  const b1 = rng.int(2, 9);
  const a2 = rng.int(1, 9);
  const b2 = rng.int(2, 9);
  const op = rng.pick(["add", "subtract", "multiply"] as const);

  let num: number;
  const den = b1 * b2;
  let opSymbol: string;

  if (op === "add") {
    num = a1 * b2 + a2 * b1;
    opSymbol = "+";
  } else if (op === "subtract") {
    num = a1 * b2 - a2 * b1;
    opSymbol = "-";
  } else {
    num = a1 * a2;
    opSymbol = "\\times";
  }

  const { num: rNum, den: rDen } = reduceFraction(num, den);
  const alreadyReduced = rDen === den && Math.abs(rNum) === Math.abs(num);
  const answer = rDen === 1 ? String(rNum) : `${rNum}/${rDen}`;
  const accepts = rDen === 1 ? [String(rNum), `${rNum}/1`] : undefined;

  const workingSteps =
    op === "multiply"
      ? [
          {
            text: `Multiply numerators and denominators straight across.`,
            tex: `\\frac{${a1}}{${b1}} \\times \\frac{${a2}}{${b2}} = \\frac{${a1} \\times ${a2}}{${b1} \\times ${b2}} = \\frac{${num}}{${den}}`,
          },
        ]
      : [
          {
            text: `Rewrite both fractions over the common denominator ${den}.`,
            tex: `\\frac{${a1}}{${b1}} = \\frac{${a1 * b2}}{${den}}, \\quad \\frac{${a2}}{${b2}} = \\frac{${a2 * b1}}{${den}}`,
          },
          {
            text: `${op === "add" ? "Add" : "Subtract"} the numerators.`,
            tex: `\\frac{${a1 * b2} ${opSymbol} ${a2 * b1}}{${den}} = \\frac{${num}}{${den}}`,
          },
        ];

  return {
    id: `arithmetic-${op}-${a1}-${b1}-${a2}-${b2}`,
    prompt: `Work out $\\frac{${a1}}{${b1}} ${opSymbol} \\frac{${a2}}{${b2}}$. Give your answer in lowest terms.`,
    answer,
    accepts,
    explanation: [
      ...workingSteps,
      {
        text: alreadyReduced
          ? "The fraction is already in lowest terms."
          : "Simplify by dividing numerator and denominator by their greatest common divisor.",
        tex: `\\frac{${num}}{${den}} = \\frac{${rNum}}{${rDen}}`,
      },
    ],
  };
}

// ---------------------------------------------------------------------------
// Topic
// ---------------------------------------------------------------------------

export const fractions: Topic = {
  slug: "fractions",
  title: "Fractions & Decimals",
  blurb: "Numerators, denominators, common denominators, and the fraction–decimal–percent bridge",
  icon: "🍕",
  accent: "sky",
  order: 10,
  status: "ready",
  prerequisites: undefined,
  lessons: [whatIsAFraction, addingAndSubtracting, multiplyingDividingAndDecimals],
  practice: [
    {
      id: "fractions-simplify",
      title: "Simplify to Lowest Terms",
      difficulty: 1,
      generate: generateSimplify,
    },
    {
      id: "fractions-arithmetic",
      title: "Add, Subtract, and Multiply Fractions",
      difficulty: 2,
      generate: generateArithmetic,
    },
  ],
};
