import type { PracticeSet, Question, Topic } from "@/content/types";

// ---------------------------------------------------------------------------
// Lessons
// ---------------------------------------------------------------------------

const powerRulesLesson = {
  slug: "power-rules",
  title: "Power Rules",
  summary: "What an exponent means, and the rules for combining powers of the same base.",
  minutes: 6,
  blocks: [
    {
      kind: "text" as const,
      content:
        "An exponent is shorthand for repeated multiplication. $a^n$ means $a$ multiplied by itself $n$ times: $a$ is the base, $n$ is the exponent (or power).",
    },
    {
      kind: "math" as const,
      tex: "a^n = \\underbrace{a \\times a \\times \\cdots \\times a}_{n \\text{ factors}}",
      caption: "The definition behind every rule below.",
    },
    {
      kind: "callout" as const,
      tone: "warn" as const,
      title: "Watch the scope",
      content:
        "An exponent only applies to what it's directly attached to. $-3^2 = -9$ (square 3, then negate), but $(-3)^2 = 9$ (square the whole thing).",
    },
    {
      kind: "text" as const,
      content:
        "When you multiply two powers of the same base, add the exponents: $a^m \\cdot a^n = a^{m+n}$. It works because you're just stacking more copies of $a$ in the same product.",
    },
    {
      kind: "text" as const,
      content:
        "Dividing works the opposite way: subtract exponents. $\\dfrac{a^m}{a^n} = a^{m-n}$ (for $a \\ne 0$). A power raised to another power multiplies the exponents: $(a^m)^n = a^{mn}$.",
    },
    {
      kind: "callout" as const,
      tone: "key" as const,
      title: "Zero and negative exponents",
      content:
        "The quotient rule with $m = n$ gives $a^n / a^n = a^0$, but that fraction is obviously 1, so $a^0 = 1$ for any $a \\ne 0$. Push the pattern further and $a^{-n} = \\dfrac{1}{a^n}$ — a negative exponent means \"reciprocal\", not \"negative number\".",
    },
    {
      kind: "steps" as const,
      title: "Simplify $2^3 \\cdot 2^{-5}$",
      steps: [
        { text: "Same base, so add the exponents.", tex: "2^3 \\cdot 2^{-5} = 2^{3 + (-5)}" },
        { text: "Add: $3 + (-5) = -2$.", tex: "2^{-2}" },
        { text: "A negative exponent flips it to a reciprocal.", tex: "2^{-2} = \\dfrac{1}{2^2} = \\dfrac{1}{4}" },
      ],
    },
    {
      kind: "example" as const,
      prompt: "Simplify $\\dfrac{x^7}{x^3}$.",
      solution: [
        { text: "Same base, dividing: subtract the exponents." },
        { text: "$7 - 3 = 4$", tex: "\\dfrac{x^7}{x^3} = x^{7-3} = x^4" },
      ],
    },
    {
      kind: "text" as const,
      content:
        "These three moves — add on multiply, subtract on divide, multiply on power-of-a-power — cover almost every exponent simplification you'll meet.",
    },
  ],
};

const rootsLesson = {
  slug: "roots-and-fractional-exponents",
  title: "Roots and Fractional Exponents",
  summary: "Square and nth roots as fractional exponents, simplifying surds, and rationalising denominators.",
  minutes: 7,
  blocks: [
    {
      kind: "text" as const,
      content:
        "A square root undoes squaring; an nth root undoes raising to the $n$th power. Both are just exponents written differently.",
    },
    {
      kind: "math" as const,
      tex: "\\sqrt{a} = a^{1/2}, \\qquad \\sqrt[n]{a} = a^{1/n}",
      caption: "A root is a fractional exponent.",
    },
    {
      kind: "callout" as const,
      tone: "warn" as const,
      title: "Mind the domain",
      content:
        "$\\sqrt{a}$ has no real value when $a$ is negative, because no real number squared gives a negative result. Odd roots don't have this problem: $\\sqrt[3]{-8} = -2$.",
    },
    {
      kind: "text" as const,
      content:
        "To simplify a surd, pull out the largest perfect square (or cube, etc.) factor you can find. $\\sqrt{50} = \\sqrt{25 \\cdot 2} = \\sqrt{25}\\cdot\\sqrt{2} = 5\\sqrt{2}$.",
    },
    {
      kind: "steps" as const,
      title: "Simplify $\\sqrt{72}$",
      steps: [
        { text: "Find the largest perfect-square factor of 72.", tex: "72 = 36 \\cdot 2" },
        { text: "Split the root over the product.", tex: "\\sqrt{72} = \\sqrt{36}\\cdot\\sqrt{2}" },
        { text: "$\\sqrt{36} = 6$, so this is as simple as it gets.", tex: "\\sqrt{72} = 6\\sqrt{2}" },
      ],
    },
    {
      kind: "text" as const,
      content:
        "A root left in the denominator is considered untidy. To rationalise it, multiply top and bottom by that same root, since $\\sqrt{a}\\cdot\\sqrt{a} = a$ removes it cleanly.",
    },
    {
      kind: "example" as const,
      prompt: "Rationalise $\\dfrac{3}{\\sqrt{5}}$.",
      solution: [
        { text: "Multiply top and bottom by $\\sqrt{5}$." },
        {
          text: "The denominator becomes a whole number.",
          tex: "\\dfrac{3}{\\sqrt{5}}\\cdot\\dfrac{\\sqrt{5}}{\\sqrt{5}} = \\dfrac{3\\sqrt{5}}{5}",
        },
      ],
    },
    {
      kind: "callout" as const,
      tone: "tip" as const,
      title: "Fractional exponents combine like any other",
      content:
        "$a^{m/n} = \\left(\\sqrt[n]{a}\\right)^m = \\sqrt[n]{a^m}$ — once a root is written as an exponent, every rule from the previous lesson applies to it unchanged.",
    },
  ],
};

const scientificNotationLesson = {
  slug: "scientific-notation",
  title: "Scientific Notation",
  summary: "Writing huge and tiny numbers in standard form, and multiplying or dividing them without the zeros.",
  minutes: 6,
  blocks: [
    {
      kind: "text" as const,
      content:
        "Standard form (scientific notation) writes a number as $a \\times 10^{n}$, where $1 \\le a < 10$ and $n$ is an integer. It's a compact way to handle very large or very small numbers.",
    },
    {
      kind: "math" as const,
      tex: "3.4 \\times 10^{5} = 340{,}000 \\qquad 3.4 \\times 10^{-5} = 0.000034",
      caption: "A positive exponent shifts the decimal point right; a negative exponent shifts it left.",
    },
    {
      kind: "callout" as const,
      tone: "tip" as const,
      title: "Counting the shift",
      content:
        "To convert a number into standard form, count how many places the decimal point moves to land just after the first non-zero digit. That count is the exponent (positive if the original number is 10 or larger, negative if it's smaller than 1).",
    },
    {
      kind: "text" as const,
      content:
        "To multiply two numbers in standard form, multiply the coefficients and add the exponents: $(a \\times 10^{m})(b \\times 10^{n}) = (a \\cdot b) \\times 10^{m+n}$.",
    },
    {
      kind: "steps" as const,
      title: "Multiply $(2 \\times 10^3)(3 \\times 10^4)$",
      steps: [
        { text: "Multiply the coefficients: $2 \\times 3 = 6$." },
        { text: "Add the exponents: $3 + 4 = 7$." },
        { text: "Combine the pieces.", tex: "(2 \\times 10^3)(3 \\times 10^4) = 6 \\times 10^{7}" },
      ],
    },
    {
      kind: "text" as const,
      content:
        "Dividing works the same way in reverse: divide the coefficients and subtract the exponents.",
    },
    {
      kind: "example" as const,
      prompt: "Simplify $\\dfrac{6 \\times 10^{8}}{2 \\times 10^{3}}$.",
      solution: [
        { text: "Divide the coefficients: $6 \\div 2 = 3$." },
        { text: "Subtract the exponents: $8 - 3 = 5$." },
        { text: "Combine.", tex: "\\dfrac{6 \\times 10^{8}}{2 \\times 10^{3}} = 3 \\times 10^{5}" },
      ],
    },
    {
      kind: "callout" as const,
      tone: "key" as const,
      title: "Orders of magnitude",
      content:
        "Each step up in the exponent is a factor of 10. Saying two quantities differ by \"three orders of magnitude\" means one is roughly $10^3 = 1000$ times the other — a quick way to compare sizes without writing out every zero.",
    },
  ],
};

// ---------------------------------------------------------------------------
// Practice: exponents-simplify
// ---------------------------------------------------------------------------

const SIMPLIFY_BASES = ["x", "y", "z", "a", "b", "n"] as const;

function formatPower(base: string, exponent: number): string {
  if (exponent === 0) return "1";
  if (exponent === 1) return base;
  return `${base}^${exponent}`;
}

function alternatePowerForms(base: string, exponent: number): string[] {
  if (exponent === 0) return [];
  if (exponent === 1) return [`${base}^1`, `${base}**1`];
  return [`${base}**${exponent}`, `${base}^{${exponent}}`];
}

const exponentsSimplify: PracticeSet = {
  id: "exponents-simplify",
  title: "Simplify powers of a base",
  difficulty: 2,
  generate(rng): Question {
    const base = rng.pick(SIMPLIFY_BASES);
    const isProduct = rng.pick([true, false] as const);

    if (isProduct) {
      const e1 = rng.int(2, 9);
      const e2 = rng.int(2, 9);
      const result = e1 + e2;
      const answer = formatPower(base, result);
      return {
        id: `simplify-product-${base}-${e1}-${e2}`,
        prompt: `Simplify: $${base}^{${e1}} \\cdot ${base}^{${e2}}$`,
        answer,
        accepts: alternatePowerForms(base, result),
        explanation: [
          { text: "Same base, multiplied together: add the exponents." },
          { text: `$${e1} + ${e2} = ${result}$`, tex: `${base}^{${e1}} \\cdot ${base}^{${e2}} = ${base}^{${e1}+${e2}} = ${answer}` },
        ],
      };
    }

    const e1 = rng.int(3, 10);
    const e2 = rng.int(1, e1);
    const result = e1 - e2;
    const answer = formatPower(base, result);
    const steps =
      result === 0
        ? [
            { text: "Same base, divided: subtract the exponents." },
            { text: `$${e1} - ${e2} = 0$, and any nonzero base to the $0$ power is $1$.`, tex: `\\dfrac{${base}^{${e1}}}{${base}^{${e2}}} = ${base}^{0} = 1` },
          ]
        : [
            { text: "Same base, divided: subtract the exponents." },
            { text: `$${e1} - ${e2} = ${result}$`, tex: `\\dfrac{${base}^{${e1}}}{${base}^{${e2}}} = ${base}^{${e1}-${e2}} = ${answer}` },
          ];
    return {
      id: `simplify-quotient-${base}-${e1}-${e2}`,
      prompt: `Simplify: $\\dfrac{${base}^{${e1}}}{${base}^{${e2}}}$`,
      answer,
      accepts: alternatePowerForms(base, result),
      explanation: steps,
    };
  },
};

// ---------------------------------------------------------------------------
// Practice: exponents-evaluate
// ---------------------------------------------------------------------------

interface EvaluateCase {
  id: string;
  prompt: string;
  answer: string;
  choices: string[];
  explanation: { text: string; tex?: string }[];
}

const EVALUATE_CASES: EvaluateCase[] = [
  {
    id: "2-5",
    prompt: "Evaluate: $2^5$",
    answer: "32",
    choices: ["32", "10", "-32", "16"],
    explanation: [
      { text: "$2^5$ means 2 multiplied by itself 5 times." },
      { text: "$2 \\times 2 \\times 2 \\times 2 \\times 2 = 32$", tex: "2^5 = 32" },
    ],
  },
  {
    id: "3-4",
    prompt: "Evaluate: $3^4$",
    answer: "81",
    choices: ["81", "12", "-81", "27"],
    explanation: [
      { text: "$3^4$ means 3 multiplied by itself 4 times." },
      { text: "$3 \\times 3 \\times 3 \\times 3 = 81$", tex: "3^4 = 81" },
    ],
  },
  {
    id: "5-3",
    prompt: "Evaluate: $5^3$",
    answer: "125",
    choices: ["125", "15", "-125", "25"],
    explanation: [
      { text: "$5^3$ means 5 multiplied by itself 3 times." },
      { text: "$5 \\times 5 \\times 5 = 125$", tex: "5^3 = 125" },
    ],
  },
  {
    id: "4-3",
    prompt: "Evaluate: $4^3$",
    answer: "64",
    choices: ["64", "12", "-64", "16"],
    explanation: [
      { text: "$4^3$ means 4 multiplied by itself 3 times." },
      { text: "$4 \\times 4 \\times 4 = 64$", tex: "4^3 = 64" },
    ],
  },
  {
    id: "10-3",
    prompt: "Evaluate: $10^3$",
    answer: "1000",
    choices: ["1000", "30", "-1000", "100"],
    explanation: [
      { text: "$10^3$ means 10 multiplied by itself 3 times." },
      { text: "$10 \\times 10 \\times 10 = 1000$", tex: "10^3 = 1000" },
    ],
  },
  {
    id: "2-6",
    prompt: "Evaluate: $2^6$",
    answer: "64",
    choices: ["64", "12", "-64", "32"],
    explanation: [
      { text: "$2^6$ means 2 multiplied by itself 6 times." },
      { text: "$2 \\times 2 \\times 2 \\times 2 \\times 2 \\times 2 = 64$", tex: "2^6 = 64" },
    ],
  },
  {
    id: "3-neg2",
    prompt: "Evaluate: $3^{-2}$",
    answer: "1/9",
    choices: ["1/9", "-6", "-1/9", "1/3"],
    explanation: [
      { text: "A negative exponent flips the base into a reciprocal." },
      { text: "$3^{-2} = \\dfrac{1}{3^2} = \\dfrac{1}{9}$", tex: "3^{-2} = \\dfrac{1}{3^2} = \\dfrac{1}{9}" },
    ],
  },
  {
    id: "2-neg3",
    prompt: "Evaluate: $2^{-3}$",
    answer: "1/8",
    choices: ["1/8", "-6", "-1/8", "1/4"],
    explanation: [
      { text: "A negative exponent flips the base into a reciprocal." },
      { text: "$2^{-3} = \\dfrac{1}{2^3} = \\dfrac{1}{8}$", tex: "2^{-3} = \\dfrac{1}{2^3} = \\dfrac{1}{8}" },
    ],
  },
  {
    id: "5-neg2",
    prompt: "Evaluate: $5^{-2}$",
    answer: "1/25",
    choices: ["1/25", "-10", "-1/25", "1/5"],
    explanation: [
      { text: "A negative exponent flips the base into a reciprocal." },
      { text: "$5^{-2} = \\dfrac{1}{5^2} = \\dfrac{1}{25}$", tex: "5^{-2} = \\dfrac{1}{5^2} = \\dfrac{1}{25}" },
    ],
  },
  {
    id: "4-neg2",
    prompt: "Evaluate: $4^{-2}$",
    answer: "1/16",
    choices: ["1/16", "-8", "-1/16", "1/4"],
    explanation: [
      { text: "A negative exponent flips the base into a reciprocal." },
      { text: "$4^{-2} = \\dfrac{1}{4^2} = \\dfrac{1}{16}$", tex: "4^{-2} = \\dfrac{1}{4^2} = \\dfrac{1}{16}" },
    ],
  },
  {
    id: "16-half",
    prompt: "Evaluate: $16^{1/2}$",
    answer: "4",
    choices: ["4", "32", "-4", "5"],
    explanation: [
      { text: "A $1/2$ exponent means square root." },
      { text: "$\\sqrt{16} = 4$ because $4 \\times 4 = 16$.", tex: "16^{1/2} = \\sqrt{16} = 4" },
    ],
  },
  {
    id: "27-third",
    prompt: "Evaluate: $27^{1/3}$",
    answer: "3",
    choices: ["3", "81", "-3", "4"],
    explanation: [
      { text: "A $1/3$ exponent means cube root." },
      { text: "$\\sqrt[3]{27} = 3$ because $3 \\times 3 \\times 3 = 27$.", tex: "27^{1/3} = \\sqrt[3]{27} = 3" },
    ],
  },
  {
    id: "25-half",
    prompt: "Evaluate: $25^{1/2}$",
    answer: "5",
    choices: ["5", "50", "-5", "6"],
    explanation: [
      { text: "A $1/2$ exponent means square root." },
      { text: "$\\sqrt{25} = 5$ because $5 \\times 5 = 25$.", tex: "25^{1/2} = \\sqrt{25} = 5" },
    ],
  },
  {
    id: "8-third",
    prompt: "Evaluate: $8^{1/3}$",
    answer: "2",
    choices: ["2", "24", "-2", "3"],
    explanation: [
      { text: "A $1/3$ exponent means cube root." },
      { text: "$\\sqrt[3]{8} = 2$ because $2 \\times 2 \\times 2 = 8$.", tex: "8^{1/3} = \\sqrt[3]{8} = 2" },
    ],
  },
  {
    id: "9-half",
    prompt: "Evaluate: $9^{1/2}$",
    answer: "3",
    choices: ["3", "18", "-3", "4"],
    explanation: [
      { text: "A $1/2$ exponent means square root." },
      { text: "$\\sqrt{9} = 3$ because $3 \\times 3 = 9$.", tex: "9^{1/2} = \\sqrt{9} = 3" },
    ],
  },
  {
    id: "64-third",
    prompt: "Evaluate: $64^{1/3}$",
    answer: "4",
    choices: ["4", "192", "-4", "5"],
    explanation: [
      { text: "A $1/3$ exponent means cube root." },
      { text: "$\\sqrt[3]{64} = 4$ because $4 \\times 4 \\times 4 = 64$.", tex: "64^{1/3} = \\sqrt[3]{64} = 4" },
    ],
  },
];

const exponentsEvaluate: PracticeSet = {
  id: "exponents-evaluate",
  title: "Evaluate a power",
  difficulty: 1,
  generate(rng): Question {
    const evalCase = rng.pick(EVALUATE_CASES);
    return {
      id: `evaluate-${evalCase.id}`,
      prompt: evalCase.prompt,
      choices: rng.shuffle(evalCase.choices),
      answer: evalCase.answer,
      explanation: evalCase.explanation,
    };
  },
};

// ---------------------------------------------------------------------------
// Topic
// ---------------------------------------------------------------------------

export const exponentsAndRoots: Topic = {
  slug: "exponents-and-roots",
  title: "Exponents & Roots",
  blurb: "Power rules, roots as fractional exponents, and scientific notation for very large or small numbers.",
  icon: "⚡",
  accent: "amber",
  order: 30,
  status: "ready",
  prerequisites: ["algebra-basics"],
  lessons: [powerRulesLesson, rootsLesson, scientificNotationLesson],
  practice: [exponentsSimplify, exponentsEvaluate],
};
