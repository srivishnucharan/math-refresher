import type { PracticeSet, Question, Topic } from "@/content/types";

// ---------------------------------------------------------------------------
// Lessons
// ---------------------------------------------------------------------------

const coreQuestionsLesson = {
  slug: "the-three-core-questions",
  title: "The Three Core Questions",
  summary: "Percent means \"out of a hundred\" — every percentage question is a fraction question in disguise.",
  minutes: 6,
  blocks: [
    {
      kind: "text" as const,
      content:
        "Per cent means \"out of a hundred\". Every percentage question is really a fraction question wearing a different hat: the same bar can be read in percent above it and in quantity below it, e.g. $0\\%, 35\\%, 50\\%, 100\\%$ lining up with $0, 140, 200, 400$ of some total.",
    },
    {
      kind: "table" as const,
      headers: ["Question", "Formula", "Example"],
      rows: [
        ["What is x% of N?", "(x / 100) × N", "35% of 400 = 0.35 × 400 = 140"],
        ["a is what % of b?", "(a / b) × 100", "140 of 400 = 140/400 × 100 = 35%"],
        ["x% of what is a?", "a ÷ (x / 100)", "35% of ? = 140 → 140 ÷ 0.35 = 400"],
      ],
      caption: "The three core percentage questions.",
    },
    {
      kind: "math" as const,
      tex: "\\dfrac{x}{100}\\,y = \\dfrac{y}{100}\\,x",
      caption: "Reversibility: x% of y equals y% of x.",
    },
    {
      kind: "callout" as const,
      tone: "tip" as const,
      title: "Use reversibility",
      content:
        "$16\\%$ of $25$ equals $25\\%$ of $16$ — both are $4$. Whenever one side of that swap is easier to do in your head, use it.",
    },
    {
      kind: "text" as const,
      content:
        "For a change by a fixed percentage, never \"find the percentage, then add it on\" as two separate steps. Multiply by a single multiplier instead.",
    },
    {
      kind: "table" as const,
      headers: ["Change", "Multiplier"],
      rows: [
        ["+5%", "× 1.05"],
        ["+15%", "× 1.15"],
        ["+50%", "× 1.50"],
        ["+100%", "× 2"],
        ["−5%", "× 0.95"],
        ["−20%", "× 0.80"],
        ["−35%", "× 0.65"],
        ["−100%", "× 0"],
      ],
      caption: "Multipliers for the fast way — the sheet's shortcut table.",
    },
    {
      kind: "example" as const,
      prompt: "Raise ₹840 by 15%, and separately reduce ₹840 by 35%.",
      solution: [
        { text: "A 15% rise means multiplying by 1.15.", tex: "840 \\times 1.15 = 966" },
        { text: "A 35% reduction means multiplying by 0.65.", tex: "840 \\times 0.65 = 546" },
      ],
    },
  ],
};

const changeAndReverseLesson = {
  slug: "percentage-change-and-reverse-percentages",
  title: "Percentage Change and Reverse Percentages",
  summary: "Percentage change always divides by the original value; reverse percentages divide by the multiplier, never add it back.",
  minutes: 7,
  blocks: [
    {
      kind: "text" as const,
      content:
        "Percentage change compares how much something moved to where it started. The denominator is always the original value — that single detail is where most marks are lost.",
    },
    {
      kind: "math" as const,
      tex: "\\%\\text{ change} = \\dfrac{\\text{new} - \\text{old}}{\\text{old}} \\times 100",
      caption: "Percentage change, with the original value always on the bottom.",
    },
    {
      kind: "example" as const,
      prompt: "A price moves from 250 to 300. What is the percentage change?",
      solution: [
        { text: "The change is 50, and the original value is 250." },
        { text: "Divide the change by the original.", tex: "\\dfrac{50}{250} \\times 100 = 20\\%" },
        { text: "A 20% increase." },
      ],
    },
    {
      kind: "example" as const,
      prompt: "The same price moves from 300 back to 250. What is the percentage change now?",
      solution: [
        { text: "The change is still 50, but now the original value is 300." },
        { text: "Divide the change by the (new) original.", tex: "\\dfrac{50}{300} \\times 100 \\approx 16.67\\%" },
        { text: "A 16.67% decrease — the same 50 rupees, a different percentage, because the starting point changed." },
      ],
    },
    {
      kind: "text" as const,
      content:
        "A reverse percentage problem gives you the value after a change and asks for the value before it. Divide by the multiplier — never just add the percentage back on.",
    },
    {
      kind: "steps" as const,
      title: "After 20% off, a shirt costs ₹480. Find the original price.",
      steps: [
        { text: "A 20% discount means the shown price is 80% of the original — a multiplier of 0.80." },
        { text: "Divide by the multiplier, don't add 20% back on.", tex: "480 \\div 0.80 = 600" },
        { text: "Check: 80% of the original should give back 480.", tex: "600 \\times 0.8 = 480 \\; \\checkmark" },
      ],
    },
    {
      kind: "callout" as const,
      tone: "warn" as const,
      title: "The wrong way",
      content:
        "$480 + 20\\%\\text{ of }480 = 576$ is wrong — adding the percentage back treats 480 as if it were the original price, but it's already the reduced price. Spot the trap: words like \"after\", \"including VAT\", \"sale price\", \"now costs\" all signal a reverse percentage problem.",
    },
    {
      kind: "text" as const,
      content:
        "For two changes applied one after another, chain the multipliers rather than adding the percentages. A shortcut for the combined percentage: net% = a + b + ab/100 (with signs included).",
    },
    {
      kind: "example" as const,
      prompt: "Apply +20% then +30% to the same amount; then apply +10% then −10%; then apply −20% then −20%.",
      solution: [
        { text: "Chain the multipliers for +20% then +30%.", tex: "1.20 \\times 1.30 = 1.56 \\Rightarrow +56\\%" },
        { text: "Check with the shortcut: 20 + 30 + (20)(30)/100 = 56.", tex: "20 + 30 + \\dfrac{20 \\times 30}{100} = 56" },
        { text: "+10% then −10% does not cancel out.", tex: "1.10 \\times 0.90 = 0.99 \\Rightarrow -1\\%" },
        { text: "−20% then −20% compounds to −36%, not −40%.", tex: "0.8 \\times 0.8 = 0.64 \\Rightarrow -36\\%" },
      ],
    },
  ],
};

const whereItShowsUpLesson = {
  slug: "where-percentages-show-up",
  title: "Where Percentages Show Up",
  summary: "Profit, loss, discount, and simple interest are all percentage-of-a-base problems — the base is the trap.",
  minutes: 6,
  blocks: [
    {
      kind: "text" as const,
      content:
        "Percentages drive a handful of standard real-world calculations. Each one is a percentage-of-something, and getting the \"something\" (the base) right is the whole difficulty.",
    },
    {
      kind: "table" as const,
      headers: ["Idea", "Formula"],
      rows: [
        ["Profit", "SP − CP"],
        ["Profit %", "(SP − CP)/CP × 100"],
        ["Loss %", "(CP − SP)/CP × 100"],
        ["Discount", "MP − SP"],
        ["Discount %", "(MP − SP)/MP × 100"],
        ["Simple interest", "SI = P × R × T / 100"],
        ["Amount", "A = P + SI"],
      ],
      caption: "Where percentages show up. CP = cost price, SP = selling price, MP = marked price.",
    },
    {
      kind: "callout" as const,
      tone: "warn" as const,
      title: "Watch the base",
      content:
        "Profit and loss percentages are always on CP (cost price); discount percentage is always on MP (marked price). Mixing the two up is the classic error.",
    },
    {
      kind: "text" as const,
      content:
        "Some percentages are worth knowing as fractions outright, so you can multiply or divide instead of using a decimal. Build any percentage from three anchors: 10% (move the decimal point), 5% (half of 10%), and 1% (move the point twice).",
    },
    {
      kind: "table" as const,
      headers: ["%", "10%", "12½%", "16⅔%", "20%", "25%", "33⅓%", "37½%", "50%", "62½%", "66⅔%", "75%", "87½%"],
      rows: [["Fraction", "1/10", "1/8", "1/6", "1/5", "1/4", "1/3", "3/8", "1/2", "5/8", "2/3", "3/4", "7/8"]],
      caption: "Percentages worth knowing as fractions.",
    },
    {
      kind: "example" as const,
      prompt: "Find 17% of 240 using the 10% / 5% / 1% anchors.",
      solution: [
        { text: "10% of 240 is found by moving the decimal point one place.", tex: "10\\% \\text{ of } 240 = 24" },
        { text: "5% is half of 10%, and 1% is a tenth of 10%.", tex: "5\\% \\text{ of } 240 = 12 \\qquad 1\\% \\text{ of } 240 = 2.4" },
        { text: "17% = 10% + 5% + 1% + 1%, so add the pieces.", tex: "24 + 12 + 2.4 + 2.4 = 40.8" },
      ],
    },
  ],
};

// ---------------------------------------------------------------------------
// Practice: percentage-of
// ---------------------------------------------------------------------------

interface PercentOfCase {
  id: string;
  display: string; // KaTeX snippet for the percentage, no surrounding $
  base: number;
  answer: number;
  method: Step2Explainer;
}

type Step2Explainer = { text: string; tex?: string }[];

const PERCENT_OF_CASES: PercentOfCase[] = [
  {
    id: "10-of-250",
    display: "10\\%",
    base: 250,
    answer: 25,
    method: [
      { text: "10% is the fraction $1/10$ — move the decimal point one place." },
      { text: "$250 \\div 10 = 25$", tex: "250 \\div 10 = 25" },
    ],
  },
  {
    id: "25-of-84",
    display: "25\\%",
    base: 84,
    answer: 21,
    method: [
      { text: "25% is the fraction $1/4$." },
      { text: "$84 \\div 4 = 21$", tex: "84 \\div 4 = 21" },
    ],
  },
  {
    id: "12half-of-96",
    display: "12\\tfrac{1}{2}\\%",
    base: 96,
    answer: 12,
    method: [
      { text: "12½% is the fraction $1/8$." },
      { text: "$96 \\div 8 = 12$", tex: "96 \\div 8 = 12" },
    ],
  },
  {
    id: "20-of-65",
    display: "20\\%",
    base: 65,
    answer: 13,
    method: [
      { text: "20% is the fraction $1/5$." },
      { text: "$65 \\div 5 = 13$", tex: "65 \\div 5 = 13" },
    ],
  },
  {
    id: "75-of-48",
    display: "75\\%",
    base: 48,
    answer: 36,
    method: [
      { text: "75% is the fraction $3/4$." },
      { text: "$48 \\div 4 \\times 3 = 36$", tex: "48 \\div 4 \\times 3 = 36" },
    ],
  },
  {
    id: "5-of-140",
    display: "5\\%",
    base: 140,
    answer: 7,
    method: [
      { text: "5% is half of 10%. 10% of 140 is 14." },
      { text: "Half of 14 is 7.", tex: "14 \\div 2 = 7" },
    ],
  },
  {
    id: "50-of-78",
    display: "50\\%",
    base: 78,
    answer: 39,
    method: [
      { text: "50% is the fraction $1/2$." },
      { text: "$78 \\div 2 = 39$", tex: "78 \\div 2 = 39" },
    ],
  },
  {
    id: "37half-of-64",
    display: "37\\tfrac{1}{2}\\%",
    base: 64,
    answer: 24,
    method: [
      { text: "37½% is the fraction $3/8$." },
      { text: "$64 \\div 8 \\times 3 = 24$", tex: "64 \\div 8 \\times 3 = 24" },
    ],
  },
  {
    id: "62half-of-88",
    display: "62\\tfrac{1}{2}\\%",
    base: 88,
    answer: 55,
    method: [
      { text: "62½% is the fraction $5/8$." },
      { text: "$88 \\div 8 \\times 5 = 55$", tex: "88 \\div 8 \\times 5 = 55" },
    ],
  },
  {
    id: "33third-of-90",
    display: "33\\tfrac{1}{3}\\%",
    base: 90,
    answer: 30,
    method: [
      { text: "33⅓% is the fraction $1/3$." },
      { text: "$90 \\div 3 = 30$", tex: "90 \\div 3 = 30" },
    ],
  },
  {
    id: "66third-of-90",
    display: "66\\tfrac{2}{3}\\%",
    base: 90,
    answer: 60,
    method: [
      { text: "66⅔% is the fraction $2/3$." },
      { text: "$90 \\div 3 \\times 2 = 60$", tex: "90 \\div 3 \\times 2 = 60" },
    ],
  },
  {
    id: "87half-of-64",
    display: "87\\tfrac{1}{2}\\%",
    base: 64,
    answer: 56,
    method: [
      { text: "87½% is the fraction $7/8$." },
      { text: "$64 \\div 8 \\times 7 = 56$", tex: "64 \\div 8 \\times 7 = 56" },
    ],
  },
  {
    id: "16twothird-of-96",
    display: "16\\tfrac{2}{3}\\%",
    base: 96,
    answer: 16,
    method: [
      { text: "16⅔% is the fraction $1/6$." },
      { text: "$96 \\div 6 = 16$", tex: "96 \\div 6 = 16" },
    ],
  },
  {
    id: "15-of-220",
    display: "15\\%",
    base: 220,
    answer: 33,
    method: [
      { text: "Build 15% from the anchors: 10% of 220 is 22, and 5% is half of that, 11." },
      { text: "$22 + 11 = 33$", tex: "22 + 11 = 33" },
    ],
  },
  {
    id: "35-of-160",
    display: "35\\%",
    base: 160,
    answer: 56,
    method: [
      { text: "Build 35% from the anchors: 10% of 160 is 16, so 30% is 48, and 5% is half of 10%, 8." },
      { text: "$48 + 8 = 56$", tex: "48 + 8 = 56" },
    ],
  },
];

const percentageOf: PracticeSet = {
  id: "percentage-of",
  title: "Percentage of a number",
  difficulty: 1,
  generate(rng): Question {
    const c = rng.pick(PERCENT_OF_CASES);
    return {
      id: `percentage-of-${c.id}`,
      prompt: `Find $${c.display}$ of $${c.base}$.`,
      answer: String(c.answer),
      explanation: c.method,
    };
  },
};

// ---------------------------------------------------------------------------
// Practice: percentage-change
// ---------------------------------------------------------------------------

interface PercentChangeCase {
  oldValue: number;
  newValue: number;
  percent: number;
  direction: "increase" | "decrease";
}

const PERCENT_CHANGE_CASES: PercentChangeCase[] = [
  { oldValue: 250, newValue: 300, percent: 20, direction: "increase" },
  { oldValue: 250, newValue: 200, percent: 20, direction: "decrease" },
  { oldValue: 80, newValue: 100, percent: 25, direction: "increase" },
  { oldValue: 100, newValue: 80, percent: 20, direction: "decrease" },
  { oldValue: 120, newValue: 150, percent: 25, direction: "increase" },
  { oldValue: 150, newValue: 120, percent: 20, direction: "decrease" },
  { oldValue: 60, newValue: 90, percent: 50, direction: "increase" },
  { oldValue: 90, newValue: 72, percent: 20, direction: "decrease" },
  { oldValue: 200, newValue: 250, percent: 25, direction: "increase" },
  { oldValue: 200, newValue: 180, percent: 10, direction: "decrease" },
  { oldValue: 100, newValue: 105, percent: 5, direction: "increase" },
  { oldValue: 100, newValue: 95, percent: 5, direction: "decrease" },
  { oldValue: 100, newValue: 115, percent: 15, direction: "increase" },
  { oldValue: 100, newValue: 85, percent: 15, direction: "decrease" },
  { oldValue: 100, newValue: 130, percent: 30, direction: "increase" },
  { oldValue: 100, newValue: 70, percent: 30, direction: "decrease" },
  { oldValue: 50, newValue: 70, percent: 40, direction: "increase" },
  { oldValue: 50, newValue: 30, percent: 40, direction: "decrease" },
  { oldValue: 50, newValue: 80, percent: 60, direction: "increase" },
  { oldValue: 50, newValue: 20, percent: 60, direction: "decrease" },
  { oldValue: 40, newValue: 70, percent: 75, direction: "increase" },
  { oldValue: 40, newValue: 10, percent: 75, direction: "decrease" },
];

const percentageChange: PracticeSet = {
  id: "percentage-change",
  title: "Percentage change",
  difficulty: 2,
  generate(rng): Question {
    const c = rng.pick(PERCENT_CHANGE_CASES);
    const change = Math.abs(c.newValue - c.oldValue);
    return {
      id: `percentage-change-${c.oldValue}-${c.newValue}`,
      prompt: `A value moves from ${c.oldValue} to ${c.newValue}. What is the percentage ${c.direction}?`,
      answer: String(c.percent),
      explanation: [
        { text: `The denominator is always the original value — here, ${c.oldValue}.` },
        { text: `The change is $|${c.newValue} - ${c.oldValue}| = ${change}$.`, tex: `|${c.newValue} - ${c.oldValue}| = ${change}` },
        { text: `Divide the change by the original and convert to a percentage.`, tex: `\\dfrac{${change}}{${c.oldValue}} \\times 100 = ${c.percent}\\%` },
      ],
    };
  },
};

// ---------------------------------------------------------------------------
// Topic
// ---------------------------------------------------------------------------

export const percentages: Topic = {
  slug: "percentages",
  title: "Percentages",
  blurb: "Percent as a fraction of a hundred — percentage of a number, percentage change, reverse percentages, and where percentages show up.",
  icon: "💯",
  accent: "violet",
  order: 110,
  status: "ready",
  prerequisites: ["fractions"],
  lessons: [coreQuestionsLesson, changeAndReverseLesson, whereItShowsUpLesson],
  practice: [percentageOf, percentageChange],
};
