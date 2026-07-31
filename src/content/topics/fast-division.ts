import type { PracticeSet, Question, Topic } from "@/content/types";

// ---------------------------------------------------------------------------
// Lessons
// ---------------------------------------------------------------------------

const divisorToolkitLesson = {
  slug: "the-divisor-toolkit",
  title: "The Divisor Toolkit",
  summary: "Turn a divisor into something friendly — halve it, shift a decimal, or split it into factors — before you divide anything.",
  minutes: 6,
  blocks: [
    {
      kind: "text" as const,
      content:
        "Division is the hardest operation to do in your head, so reshape it: turn the divisor into something friendly before you divide anything.",
    },
    {
      kind: "math" as const,
      tex: "a \\div (b \\times c) = (a \\div b) \\div c",
      caption:
        "Split a composite divisor into factors and divide in stages — pick the order that keeps the numbers clean.",
    },
    {
      kind: "table" as const,
      headers: ["Divide by", "Do this instead", "Worked example"],
      rows: [
        ["$\\div 4$", "Halve twice", "$372 \\div 4 \\to 186 \\to 93$"],
        ["$\\div 5$", "$\\times 2$, then $\\div 10$", "$345 \\div 5 \\to 690 \\to 69$"],
        ["$\\div 8$", "Halve three times", "$592 \\div 8 \\to 296 \\to 148 \\to 74$"],
        ["$\\div 16$", "Halve four times", "$592 \\div 16 \\to 296 \\to 148 \\to 74 \\to 37$"],
        ["$\\div 25$", "$\\times 4$, then $\\div 100$", "$1300 \\div 25 \\to 5200 \\to 52$"],
        ["$\\div 50$", "$\\times 2$, then $\\div 100$", "$4300 \\div 50 \\to 8600 \\to 86$"],
        ["$\\div 125$", "$\\times 8$, then $\\div 1000$", "$3000 \\div 125 \\to 24000 \\to 24$"],
      ],
      caption: "Each of these swaps an awkward division for a doubling/halving chain plus a decimal shift.",
    },
    {
      kind: "example" as const,
      prompt: "Simplify $936 \\div 12$ by splitting the divisor into factors.",
      solution: [
        { text: "12 factors as 4 × 3 — pick an order that keeps the numbers clean.", tex: "12 = 4 \\times 3" },
        { text: "Divide by 4 first.", tex: "936 \\div 4 = 234" },
        { text: "Then divide by 3.", tex: "234 \\div 3 = 78" },
        { text: "So $936 \\div 12 = 78$.", tex: "936 \\div 12 = 78" },
      ],
    },
    {
      kind: "steps" as const,
      title: "Cancel before you divide: $4800 \\div 150$",
      steps: [
        { text: "Strip a common factor of 10 from both numbers.", tex: "4800 \\div 150 \\to 480 \\div 15" },
        { text: "Strip a common factor of 5.", tex: "480 \\div 15 \\to 96 \\div 3" },
        { text: "Finish the simple division that's left.", tex: "96 \\div 3 = 32" },
      ],
    },
    {
      kind: "example" as const,
      prompt: "Simplify $1728 \\div 144$ using halve-and-halve.",
      solution: [
        { text: "Halve both numbers repeatedly — the quotient never changes.", tex: "1728 \\div 144 \\to 864 \\div 72" },
        { text: "Keep halving.", tex: "864 \\div 72 \\to 432 \\div 36 \\to 216 \\div 18 \\to 108 \\div 9" },
        { text: "The last step is a simple direct division.", tex: "108 \\div 9 = 12" },
      ],
    },
    {
      kind: "callout" as const,
      tone: "tip" as const,
      title: "Halve & halve",
      content:
        "Halving both the dividend and the divisor leaves the quotient unchanged — the mirror image of the rule that lets you double both numbers in a multiplication.",
    },
  ],
};

const nikhilamAndRunningSumsLesson = {
  slug: "nikhilam-and-running-sums",
  title: "Nikhilam Division and Running Sums",
  summary: "Two Vedic shortcuts: dividing near a round base by only ever adding, and dividing by 9 with a running total.",
  minutes: 6,
  blocks: [
    {
      kind: "text" as const,
      content:
        "For divisors sitting just below a round base — 10, 100, 1000 — Nikhilam division replaces subtraction with addition, using the divisor's complement.",
    },
    {
      kind: "steps" as const,
      title: "Nikhilam division: $1234 \\div 98$",
      steps: [
        { text: "Find the complement of the divisor — its distance to the base 100.", tex: "100 - 98 = 02" },
        {
          text: "Split the dividend so the right-hand block has as many digits as the divisor: 98 has 2 digits, so split 1234 into 12 and 34.",
        },
        {
          text: "Bring down the first digit, $1$ — that is the first quotient digit. Multiply it by the complement and write the result in the next columns.",
          tex: "1 \\times 02 = 02",
        },
        {
          text: "Add down the second column: $2 + 0 = 2$, so the second quotient digit is $2$. Multiply that by the complement as well.",
          tex: "2 \\times 02 = 04",
        },
        {
          text: "Now add the right-hand block and both partial products, keeping each in its own column — the first product sits one place further left than the second.",
          tex: "34 + 20 + 4 = 58",
        },
        {
          text: "Quotient $12$, remainder $58$. Check with the division identity.",
          tex: "98 \\times 12 + 58 = 1176 + 58 = 1234",
        },
      ],
    },
    {
      kind: "text" as const,
      content:
        "Dividing by 9 has its own pure Vedic shortcut: bring down the first digit, then keep a running total across the rest of the number.",
    },
    {
      kind: "example" as const,
      prompt: "Divide $1231 \\div 9$ using running sums.",
      solution: [
        { text: "Bring down the first digit as the start of the quotient.", tex: "1" },
        { text: "Add the next digit to the running total.", tex: "1 + 2 = 3" },
        { text: "Add the next digit.", tex: "3 + 3 = 6" },
        { text: "Add the last digit — this final total is the remainder.", tex: "6 + 1 = 7" },
        {
          text: "Quotient 136, remainder 7. Check: $9 \\times 136 + 7 = 1224 + 7 = 1231$.",
          tex: "9 \\times 136 + 7 = 1231",
        },
      ],
    },
    {
      kind: "callout" as const,
      tone: "tip" as const,
      title: "Carry the excess",
      content:
        "If any running total reaches 9 or more, carry the excess forward — e.g. $2314 \\div 9$ gives running totals that end in 256 remainder 10, which is not a valid remainder, so it adjusts to quotient 257, remainder 1.",
    },
    {
      kind: "callout" as const,
      tone: "key" as const,
      title: "When to reach for these",
      content:
        "Nikhilam division shines when the divisor sits within a few units of 10, 100 or 1000. The running-sum trick is specifically built for 9 (and adapts the same way for 11).",
    },
  ],
};

const decimalsAndIdentityLesson = {
  slug: "decimals-and-the-division-identity",
  title: "Decimals, the Division Identity, and Estimating",
  summary: "Turn decimal division into whole-number division by shifting the point, then use the division identity to check — and estimate — every answer.",
  minutes: 6,
  blocks: [
    {
      kind: "text" as const,
      content:
        "Decimal divisors are not scary — multiply both the dividend and the divisor by 10, 100, or more until the divisor is a whole number. The quotient does not change.",
    },
    {
      kind: "table" as const,
      headers: ["Problem", "Scale by", "Becomes"],
      rows: [
        ["$4.8 \\div 0.16$", "$\\times 100$", "$480 \\div 16 = 30$"],
        ["$0.35 \\div 0.7$", "$\\times 10$", "$3.5 \\div 7 = 0.5$"],
        ["$6.3 \\div 0.009$", "$\\times 1000$", "$6300 \\div 9 = 700$"],
      ],
      caption: "Multiply until the divisor is a whole number — the answer is unchanged.",
    },
    {
      kind: "callout" as const,
      tone: "tip" as const,
      title: "Moving the point",
      content:
        "$\\div 10$ shifts the decimal point one place left, $\\div 100$ shifts it two places left, $\\times 1000$ shifts it three places right — the same rule driving the shifts above.",
    },
    {
      kind: "math" as const,
      tex: "\\text{Dividend} = \\text{Divisor} \\times \\text{Quotient} + \\text{Remainder}, \\quad 0 \\le \\text{Remainder} < \\text{Divisor}",
      caption: "The division identity — the check for every division, and the tool for most remainder problems.",
    },
    {
      kind: "example" as const,
      prompt: "Divide $247 \\div 8$ and check the answer with the identity.",
      solution: [
        { text: "Find a friendly multiple of 8 close to 247 without going over.", tex: "8 \\times 30 = 240" },
        { text: "Subtract to find what's left over.", tex: "247 - 240 = 7" },
        { text: "So $247 \\div 8$ is 30 remainder 7." },
        { text: "Check: $8 \\times 30 + 7 = 240 + 7 = 247$.", tex: "8 \\times 30 + 7 = 247" },
      ],
    },
    {
      kind: "callout" as const,
      tone: "warn" as const,
      title: "Remainder too big means quotient too small",
      content:
        "A remainder equal to or bigger than the divisor means the quotient is too small — increase the quotient and subtract again.",
    },
    {
      kind: "steps" as const,
      title: "Estimate first: $3847 \\div 62$",
      steps: [
        { text: "Round the divisor and try a nearby multiple.", tex: "62 \\times 60 = 3720" },
        {
          text: "3720 is close to 3847 without overshooting, so the quotient starts in the 60s.",
        },
        { text: "Refine from that estimate rather than guessing digit by digit." },
      ],
    },
    {
      kind: "callout" as const,
      tone: "warn" as const,
      title: "A place-value slip",
      content:
        "Any answer that lands near 600 or near 6 instead of in the 60s is a place-value slip — sanity-check the size of your answer against the estimate before trusting it.",
    },
  ],
};

// ---------------------------------------------------------------------------
// Practice: division-shortcuts
// ---------------------------------------------------------------------------

const DIVISOR_SHIFTS: Record<5 | 25 | 50, { multiplier: number; shift: number }> = {
  5: { multiplier: 2, shift: 1 },
  25: { multiplier: 4, shift: 2 },
  50: { multiplier: 2, shift: 2 },
};

const divisionShortcuts: PracticeSet = {
  id: "division-shortcuts",
  title: "Divide by 5, 25 or 50",
  difficulty: 2,
  generate(rng): Question {
    const divisor = rng.pick([5, 25, 50] as const);
    const { multiplier, shift } = DIVISOR_SHIFTS[divisor];

    let dividend: number;
    let answer: string;

    if (divisor === 5) {
      const whole = rng.int(20, 400);
      const digit = rng.pick([0, 2, 4, 6, 8]);
      dividend = whole * 5 + digit / 2;
      answer = digit === 0 ? String(whole) : `${whole}.${digit}`;
    } else {
      const whole = rng.int(4, 120);
      dividend = whole * divisor;
      answer = String(whole);
    }

    const scaled = dividend * multiplier;
    const shiftWord = shift === 1 ? "one place" : `${shift} places`;
    const power = Math.pow(10, shift);

    return {
      id: `division-shortcut-${divisor}-${dividend}`,
      prompt: `Divide: $${dividend} \\div ${divisor}$`,
      answer,
      explanation: [
        {
          text: `Divide by ${divisor} by multiplying by ${multiplier}, then shifting the decimal point ${shiftWord} left.`,
        },
        { text: "Multiply first.", tex: `${dividend} \\times ${multiplier} = ${scaled}` },
        {
          text: `Shifting ${shiftWord} left divides by ${power}, which undoes the ${multiplier}× and leaves the answer.`,
          tex: `${scaled} \\to ${answer}`,
        },
        { text: "Check with the division identity.", tex: `${divisor} \\times ${answer} = ${dividend}` },
      ],
    };
  },
};

// ---------------------------------------------------------------------------
// Topic
// ---------------------------------------------------------------------------

export const fastDivision: Topic = {
  slug: "fast-division",
  title: "Fast Division",
  blurb: "Division shortcuts — friendly divisors, Nikhilam near a base, the running-sum trick for 9, and the identity that checks every answer.",
  icon: "➗",
  accent: "amber",
  order: 40,
  status: "ready",
  prerequisites: ["fast-multiplication"],
  lessons: [divisorToolkitLesson, nikhilamAndRunningSumsLesson, decimalsAndIdentityLesson],
  practice: [divisionShortcuts],
};
