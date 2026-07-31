import type { PracticeSet, Question, Topic } from "@/content/types";

// ---------------------------------------------------------------------------
// Lessons
// ---------------------------------------------------------------------------

const whatIsALogarithmLesson = {
  slug: "what-is-a-logarithm",
  title: "What Is a Logarithm?",
  summary: "A logarithm is the inverse of a power — it answers the question \"what exponent gives me this?\"",
  minutes: 6,
  blocks: [
    {
      kind: "text" as const,
      content:
        "A logarithm undoes exponentiation the same way a square root undoes squaring. $\\log_b x$ asks: \"$b$ raised to what power gives $x$?\"",
    },
    {
      kind: "math" as const,
      tex: "\\log_b x = y \\iff b^y = x",
      caption: "The log statement and the exponent statement say the same thing.",
    },
    {
      kind: "callout" as const,
      tone: "key" as const,
      title: "Read it out loud",
      content:
        "$\\log_2 8 = 3$ reads as \"log base 2 of 8 equals 3\", which is just a rearrangement of \"$2$ to the $3$ equals $8$\".",
    },
    {
      kind: "steps" as const,
      title: "Convert $2^3 = 8$ into log form",
      steps: [
        { text: "The base of the power becomes the base of the log." },
        { text: "The exponent becomes the value the log equals." },
        { text: "Rewrite the statement.", tex: "2^3 = 8 \\iff \\log_2 8 = 3" },
      ],
    },
    {
      kind: "callout" as const,
      tone: "tip" as const,
      title: "Why $\\log_b 1 = 0$",
      content:
        "Any base $b$ (with $b > 0$ and $b \\ne 1$) raised to the $0$ power is $1$, so $\\log_b 1$ is always $0$ — no matter what the base is.",
    },
    {
      kind: "text" as const,
      content:
        "Two bases show up so often they get their own notation: $\\log x$ with no base written means base $10$ (the common log), and $\\ln x$ means base $e \\approx 2.718$ (the natural log).",
    },
    {
      kind: "example" as const,
      prompt: "Evaluate $\\log_4 16$.",
      solution: [
        { text: "Ask: 4 to what power gives 16?" },
        { text: "$4^2 = 16$, so the answer is $2$.", tex: "\\log_4 16 = 2" },
      ],
    },
  ],
};

const logRulesLesson = {
  slug: "log-rules",
  title: "Log Rules",
  summary: "The product, quotient and power rules for logarithms, plus the change-of-base formula.",
  minutes: 7,
  blocks: [
    {
      kind: "text" as const,
      content:
        "Because a logarithm is an exponent in disguise, the log rules mirror the exponent rules from the previous topic almost exactly.",
    },
    {
      kind: "math" as const,
      tex: "\\log_b(mn) = \\log_b m + \\log_b n",
      caption: "Product rule: a log of a product splits into a sum of logs.",
    },
    {
      kind: "math" as const,
      tex: "\\log_b\\!\\left(\\dfrac{m}{n}\\right) = \\log_b m - \\log_b n",
      caption: "Quotient rule: a log of a quotient splits into a difference of logs.",
    },
    {
      kind: "math" as const,
      tex: "\\log_b(m^k) = k \\log_b m",
      caption: "Power rule: an exponent inside a log moves out front as a multiplier.",
    },
    {
      kind: "table" as const,
      headers: ["Rule", "Statement"],
      rows: [
        ["Product", "log_b(mn) = log_b m + log_b n"],
        ["Quotient", "log_b(m/n) = log_b m - log_b n"],
        ["Power", "log_b(m^k) = k log_b m"],
        ["Change of base", "log_b x = log_k x / log_k b"],
      ],
      caption: "The four identities worth memorising.",
    },
    {
      kind: "callout" as const,
      tone: "warn" as const,
      title: "A common mistake",
      content:
        "$\\log_b(m+n)$ is not the same as $\\log_b m + \\log_b n$. The product rule only works on a product inside the log, never on a sum.",
    },
    {
      kind: "text" as const,
      content:
        "Most calculators only have $\\log$ (base 10) and $\\ln$ (base $e$) buttons. The change-of-base formula, $\\log_b x = \\dfrac{\\log_k x}{\\log_k b}$, lets you compute any base with either one.",
    },
    {
      kind: "steps" as const,
      title: "Expand $\\log_2(8x^3)$",
      steps: [
        { text: "Split the product first.", tex: "\\log_2(8x^3) = \\log_2 8 + \\log_2 x^3" },
        { text: "Evaluate the constant term and apply the power rule to the rest." },
        { text: "$\\log_2 8 = 3$ and $\\log_2 x^3 = 3\\log_2 x$.", tex: "\\log_2(8x^3) = 3 + 3\\log_2 x" },
      ],
    },
    {
      kind: "example" as const,
      prompt: "Condense $\\log_5 20 - \\log_5 4$ into a single logarithm.",
      solution: [
        { text: "A difference of logs with the same base is the log of the quotient." },
        { text: "$20 \\div 4 = 5$", tex: "\\log_5 20 - \\log_5 4 = \\log_5\\!\\left(\\dfrac{20}{4}\\right) = \\log_5 5 = 1" },
      ],
    },
  ],
};

const solvingWithLogsLesson = {
  slug: "solving-with-logs",
  title: "Solving with Logarithms",
  summary: "Using logs to solve exponential equations, and where log scales show up in real data.",
  minutes: 7,
  blocks: [
    {
      kind: "text" as const,
      content:
        "When the variable sits in an exponent, logs are how you bring it back down to solve for it. Start by isolating the exponential piece: $a \\cdot b^x = c$ becomes $b^x = c/a$.",
    },
    {
      kind: "steps" as const,
      title: "Solve $50 \\cdot 2^x = 800$",
      steps: [
        { text: "Divide both sides by 50 to isolate the power.", tex: "2^x = 16" },
        { text: "Take $\\log_2$ of both sides — or just recognise 16 as a power of 2." },
        { text: "$2^4 = 16$, so $x = 4$.", tex: "x = \\log_2 16 = 4" },
      ],
    },
    {
      kind: "math" as const,
      tex: "x = \\log_b\\!\\left(\\dfrac{c}{a}\\right)",
      caption: "The general solution to $a \\cdot b^x = c$.",
    },
    {
      kind: "text" as const,
      content:
        "This same shape models growth and decay: a population, an investment, or a radioactive sample changing by a constant factor each period follows $N(t) = N_0 \\cdot b^{t}$, with $b > 1$ for growth and $0 < b < 1$ for decay.",
    },
    {
      kind: "callout" as const,
      tone: "key" as const,
      title: "Half-life",
      content:
        "A substance with half-life $h$ follows $N(t) = N_0 \\left(\\dfrac{1}{2}\\right)^{t/h}$ — every $h$ units of time, whatever is left gets cut in half.",
    },
    {
      kind: "example" as const,
      prompt: "A sample of 80 g has a half-life of 3 days. How much remains after 9 days?",
      solution: [
        { text: "9 days is 3 half-lives, since $9 / 3 = 3$." },
        { text: "Halve the sample three times.", tex: "80 \\to 40 \\to 20 \\to 10" },
        { text: "10 g remains after 9 days." },
      ],
    },
    {
      kind: "text" as const,
      content:
        "Logs also show up whenever a quantity spans many orders of magnitude — the Richter scale, pH, and decibels are all log scales, where each whole step is a multiplicative jump rather than an additive one.",
    },
    {
      kind: "callout" as const,
      tone: "tip" as const,
      title: "Spotting a log scale",
      content:
        "If evenly spaced gridlines on a graph are labelled 1, 10, 100, 1000 instead of 1, 2, 3, 4 — that axis is logarithmic, built so wildly different sizes fit on the same picture.",
    },
  ],
};

// ---------------------------------------------------------------------------
// Practice: logs-evaluate
// ---------------------------------------------------------------------------

const LOG_BASES = [2, 3, 5, 10] as const;
const MAX_EXPONENT: Record<number, number> = { 2: 8, 3: 5, 5: 4, 10: 4 };

const logsEvaluate: PracticeSet = {
  id: "logs-evaluate",
  title: "Evaluate a logarithm",
  difficulty: 1,
  generate(rng): Question {
    const base = rng.pick(LOG_BASES);
    const exponent = rng.int(1, MAX_EXPONENT[base]);
    const x = Math.pow(base, exponent);
    return {
      id: `log-evaluate-${base}-${exponent}`,
      prompt: `Evaluate: $\\log_{${base}} ${x}$`,
      answer: String(exponent),
      explanation: [
        { text: `A logarithm asks "what power?". Here: ${base} to what power gives ${x}?` },
        { text: `$${base}^{${exponent}} = ${x}$`, tex: `${base}^{${exponent}} = ${x}` },
        { text: `So $\\log_{${base}} ${x} = ${exponent}$.` },
      ],
    };
  },
};

// ---------------------------------------------------------------------------
// Practice: logs-rules
// ---------------------------------------------------------------------------

interface RulesCase {
  id: string;
  prompt: string;
  answer: string;
  choices: string[];
  explanation: { text: string; tex?: string }[];
}

const RULES_CASES: RulesCase[] = [
  {
    id: "condense-product-2-5-7",
    prompt: "Write as a single logarithm: $\\log_2 5 + \\log_2 7$",
    answer: "log_2(35)",
    choices: ["log_2(35)", "log_2(12)", "log_4(35)", "log_2(5)*log_2(7)"],
    explanation: [
      { text: "A sum of logs with the same base is the log of the product." },
      { text: "$5 \\times 7 = 35$", tex: "\\log_2 5 + \\log_2 7 = \\log_2(35)" },
    ],
  },
  {
    id: "condense-product-5-3-8",
    prompt: "Write as a single logarithm: $\\log_5 3 + \\log_5 8$",
    answer: "log_5(24)",
    choices: ["log_5(24)", "log_5(11)", "log_10(24)", "log_5(3)*log_5(8)"],
    explanation: [
      { text: "A sum of logs with the same base is the log of the product." },
      { text: "$3 \\times 8 = 24$", tex: "\\log_5 3 + \\log_5 8 = \\log_5(24)" },
    ],
  },
  {
    id: "condense-quotient-3-12-4",
    prompt: "Write as a single logarithm: $\\log_3 12 - \\log_3 4$",
    answer: "log_3(3)",
    choices: ["log_3(3)", "log_3(8)", "log_9(3)", "log_3(1/3)"],
    explanation: [
      { text: "A difference of logs with the same base is the log of the quotient." },
      { text: "$12 \\div 4 = 3$", tex: "\\log_3 12 - \\log_3 4 = \\log_3(3)" },
    ],
  },
  {
    id: "condense-quotient-5-20-5",
    prompt: "Write as a single logarithm: $\\log_5 20 - \\log_5 5$",
    answer: "log_5(4)",
    choices: ["log_5(4)", "log_5(15)", "log_25(4)", "log_5(1/4)"],
    explanation: [
      { text: "A difference of logs with the same base is the log of the quotient." },
      { text: "$20 \\div 5 = 4$", tex: "\\log_5 20 - \\log_5 5 = \\log_5(4)" },
    ],
  },
  {
    id: "condense-quotient-2-42-6",
    prompt: "Write as a single logarithm: $\\log_2 42 - \\log_2 6$",
    answer: "log_2(7)",
    choices: ["log_2(7)", "log_2(36)", "log_4(7)", "log_2(1/7)"],
    explanation: [
      { text: "A difference of logs with the same base is the log of the quotient." },
      { text: "$42 \\div 6 = 7$", tex: "\\log_2 42 - \\log_2 6 = \\log_2(7)" },
    ],
  },
  {
    id: "expand-power-2-x-5",
    prompt: "Expand: $\\log_2(x^5)$",
    answer: "5*log_2(x)",
    choices: ["5*log_2(x)", "log_2(5x)", "x*log_2(5)", "5+log_2(x)"],
    explanation: [
      { text: "The power rule moves the exponent out front as a multiplier." },
      { text: "$\\log_2(x^5) = 5\\log_2 x$", tex: "\\log_2(x^5) = 5\\log_2 x" },
    ],
  },
  {
    id: "expand-power-3-y-4",
    prompt: "Expand: $\\log_3(y^4)$",
    answer: "4*log_3(y)",
    choices: ["4*log_3(y)", "log_3(4y)", "y*log_3(4)", "4+log_3(y)"],
    explanation: [
      { text: "The power rule moves the exponent out front as a multiplier." },
      { text: "$\\log_3(y^4) = 4\\log_3 y$", tex: "\\log_3(y^4) = 4\\log_3 y" },
    ],
  },
  {
    id: "expand-power-10-z-6",
    prompt: "Expand: $\\log_{10}(z^6)$",
    answer: "6*log_10(z)",
    choices: ["6*log_10(z)", "log_10(6z)", "z*log_10(6)", "6+log_10(z)"],
    explanation: [
      { text: "The power rule moves the exponent out front as a multiplier." },
      { text: "$\\log_{10}(z^6) = 6\\log_{10} z$", tex: "\\log_{10}(z^6) = 6\\log_{10} z" },
    ],
  },
];

const logsRules: PracticeSet = {
  id: "logs-rules",
  title: "Condense and expand logs",
  difficulty: 2,
  generate(rng): Question {
    const rulesCase = rng.pick(RULES_CASES);
    return {
      id: `logs-rules-${rulesCase.id}`,
      prompt: rulesCase.prompt,
      choices: rng.shuffle(rulesCase.choices),
      answer: rulesCase.answer,
      explanation: rulesCase.explanation,
    };
  },
};

// ---------------------------------------------------------------------------
// Topic
// ---------------------------------------------------------------------------

export const logarithms: Topic = {
  slug: "logarithms",
  title: "Logarithms",
  blurb: "Logs as inverse powers, the product/quotient/power rules, and solving exponential equations.",
  icon: "📈",
  accent: "emerald",
  order: 140,
  status: "ready",
  prerequisites: ["exponents-and-roots"],
  lessons: [whatIsALogarithmLesson, logRulesLesson, solvingWithLogsLesson],
  practice: [logsEvaluate, logsRules],
};
