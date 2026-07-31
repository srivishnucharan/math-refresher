import type { PracticeSet, Question, Topic } from "@/content/types";

// ---------------------------------------------------------------------------
// Lessons
// ---------------------------------------------------------------------------

const roundAndEqualAdditionLesson = {
  slug: "round-compensate-and-equal-addition",
  title: "Round and Compensate, Equal Addition",
  summary:
    "Two ways to dodge borrowing entirely: over-subtract and hand back the difference, or shift both numbers so the borrow disappears.",
  minutes: 6,
  blocks: [
    {
      kind: "text" as const,
      content:
        "Borrowing is where marks are lost. Every method here is designed to remove the borrow completely.",
    },
    {
      kind: "text" as const,
      content:
        "Method 1 — round and compensate: take away too much on purpose, then hand back the difference. Note the sign flips: over-subtract, then add.",
    },
    {
      kind: "math" as const,
      tex: "a - b = a - (b + d) + d",
    },
    {
      kind: "steps" as const,
      title: "$523 - 198$",
      steps: [
        { text: "198 is 2 short of 200 — subtract 200, then add 2 back." },
        { text: "Write the shortcut.", tex: "523 - 198 = 523 - 200 + 2" },
        { text: "Work it through.", tex: "323 + 2 = 325" },
      ],
    },
    {
      kind: "example" as const,
      prompt: "Use round and compensate on $1234 - 998$.",
      solution: [
        { text: "998 is 2 short of 1000." },
        { text: "Write the shortcut.", tex: "1234 - 998 = 1234 - 1000 + 2" },
        { text: "Work it through.", tex: "234 + 2 = 236" },
      ],
    },
    {
      kind: "callout" as const,
      tone: "tip" as const,
      title: "Works with money too",
      content: "$50.00 - 19.95 = 50 - 20 + 0.05 = 30.05$ — round the price, then hand back the pennies.",
    },
    {
      kind: "text" as const,
      content:
        "Method 3 — equal addition: adding the same amount to both numbers leaves the difference unchanged. Add 1 to a number of all 9s and the borrowing vanishes.",
    },
    {
      kind: "math" as const,
      tex: "a - b = (a + k) - (b + k)",
    },
    {
      kind: "steps" as const,
      title: "$1000 - 472$ with no borrowing",
      steps: [
        { text: "Shift the minuend down by 1 so it becomes an all-9s number.", tex: "(1000 - 1) - 472 + 1" },
        { text: "999 never needs to borrow against any digit.", tex: "999 - 472 = 527" },
        { text: "Add the 1 back to undo the shift.", tex: "527 + 1 = 528" },
      ],
    },
    {
      kind: "example" as const,
      prompt: "Use equal addition on $8000 - 3456$.",
      solution: [
        { text: "Shift the minuend down by 1.", tex: "(8000 - 1) - 3456 + 1" },
        { text: "7999 never needs to borrow.", tex: "7999 - 3456 = 4543" },
        { text: "Add the 1 back.", tex: "4543 + 1 = 4544" },
      ],
    },
  ],
};

const nikhilamAndComplementsLesson = {
  slug: "vedic-nikhilam-and-complements",
  title: "Vedic Nikhilam and Complements",
  summary:
    "\"All from 9, and the last from 10\" turns subtraction from any power of ten into a digit-by-digit reading, and complements power it.",
  minutes: 7,
  blocks: [
    {
      kind: "text" as const,
      content:
        "Method 2 — Vedic Nikhilam: Nikhilaṁ Navataścaramaṁ Daśataḥ — \"all from 9, and the last from 10.\" The instant way to subtract from any power of ten.",
    },
    {
      kind: "callout" as const,
      tone: "key" as const,
      title: "The rule",
      content: "Every digit from 9, only the last from 10.",
    },
    {
      kind: "steps" as const,
      title: "$10000 - 4356$ digit by digit",
      steps: [
        { text: "Line 4356 up under the power of ten." },
        {
          text: "Subtract every digit from 9, except the last — subtract that one from 10.",
          tex: "9-4=5,\\ 9-3=6,\\ 9-5=4,\\ 10-6=4",
        },
        { text: "Read the results together.", tex: "10000 - 4356 = 5644" },
      ],
    },
    {
      kind: "example" as const,
      prompt: "Use Nikhilam on $100000 - 21634$.",
      solution: [
        { text: "Apply the rule to each digit of 21634.", tex: "9-2=7,\\ 9-1=8,\\ 9-6=3,\\ 9-3=6,\\ 10-4=6" },
        { text: "Read the digits together.", tex: "100000 - 21634 = 78366" },
      ],
    },
    {
      kind: "callout" as const,
      tone: "tip" as const,
      title: "Trailing zeros",
      content:
        "In $4500 - 1370$, ignore the final 0s: do $450 - 137 = 313$ with the same rule, then put the 0 back to get $3130$.",
    },
    {
      kind: "text" as const,
      content:
        "Complements — learn these: a complement is the gap to the next round number. Fluency here powers Vedic multiplication and division too.",
    },
    {
      kind: "table" as const,
      headers: ["To 10", "To 100", "To 1000"],
      rows: [
        ["3 -> 7", "23 -> 77", "123 -> 877"],
        ["6 -> 4", "48 -> 52", "406 -> 594"],
        ["8 -> 2", "91 -> 9", "750 -> 250"],
      ],
      caption: "Each pair adds exactly to the round number naming its column.",
    },
    {
      kind: "callout" as const,
      tone: "key" as const,
      title: "Sanity check",
      content: "The two numbers in a complement pair must add exactly to the round number: $48 + 52 = 100$.",
    },
  ],
};

const countUpAndLeftToRightLesson = {
  slug: "count-up-and-left-to-right",
  title: "Count Up and Left to Right",
  summary:
    "Walk from the small number to the big one in easy hops instead of subtracting, or start from the biggest place value and allow negative part-answers.",
  minutes: 6,
  blocks: [
    {
      kind: "text" as const,
      content:
        "Method 4 — count up (shopkeeper): do not subtract at all. Walk up from the small number to the big one in easy hops and add the hops. This is exactly how change is counted at a till.",
    },
    {
      kind: "steps" as const,
      title: "$200 - 137$",
      steps: [
        { text: "Hop from 137 to a round number.", tex: "137 \\to 140 \\quad (+3)" },
        { text: "Hop from there to 200.", tex: "140 \\to 200 \\quad (+60)" },
        { text: "Add the hops.", tex: "3 + 60 = 63" },
      ],
    },
    {
      kind: "example" as const,
      prompt: "Count up on $2026 - 1987$.",
      solution: [
        { text: "Hop from 1987 to 2000.", tex: "1987 \\to 2000 \\quad (+13)" },
        { text: "Hop from 2000 to 2026.", tex: "2000 \\to 2026 \\quad (+26)" },
        { text: "Add the hops.", tex: "13 + 26 = 39" },
      ],
    },
    {
      kind: "callout" as const,
      tone: "tip" as const,
      title: "When to reach for it",
      content: "Best when the two numbers are close together — the closer they are, the fewer and smaller the hops.",
    },
    {
      kind: "text" as const,
      content:
        "Method 5 — left to right: the same idea as addition — start big. Allow negative part-answers instead of borrowing.",
    },
    {
      kind: "steps" as const,
      title: "$856 - 342$",
      steps: [
        { text: "Hundreds first.", tex: "800 - 300 = 500" },
        { text: "Add the tens (a positive part-answer here).", tex: "500 + (50 - 40) = 510" },
        { text: "Add the units.", tex: "510 + (6 - 2) = 514" },
      ],
    },
    {
      kind: "example" as const,
      prompt: "Subtract left to right: $743 - 268$.",
      solution: [
        { text: "Hundreds first.", tex: "700 - 200 = 500" },
        { text: "The tens part-answer is negative — subtract it.", tex: "500 - (60 - 40) = 480" },
        { text: "The units part-answer is negative too.", tex: "480 - (8 - 3) = 475" },
      ],
    },
    {
      kind: "callout" as const,
      tone: "key" as const,
      title: "No borrowing, just signed hops",
      content:
        "When a place value in the subtrahend is bigger than the matching one in the minuend, that part-answer is simply negative — you subtract it from the running total instead of borrowing from the neighbour.",
    },
  ],
};

const checkingSubtractionLesson = {
  slug: "checking-subtraction",
  title: "Checking Subtraction",
  summary: "Two instant checks — adding back, and casting out nines the same way you did for addition.",
  minutes: 4,
  blocks: [
    {
      kind: "text" as const,
      content: "Two checks, both instant, catch almost every slip without redoing the whole subtraction.",
    },
    {
      kind: "steps" as const,
      title: "Check 1 — add back: $743 - 268 = 475$",
      steps: [
        { text: "Add the answer to the number you subtracted." },
        { text: "You should land back on the original number.", tex: "475 + 268 = 743 \\quad \\checkmark" },
      ],
    },
    {
      kind: "steps" as const,
      title: "Check 2 — cast out nines: $743 - 268 = 475$",
      steps: [
        { text: "Reduce 743 to a digit root.", tex: "7+4+3=14 \\to 1+4=5" },
        { text: "Reduce 268 to a digit root.", tex: "2+6+8=16 \\to 1+6=7" },
        { text: "Subtract the reduced digits; if negative, add 9.", tex: "5-7=-2 \\to -2+9=7" },
        { text: "Reduce the claimed answer and compare.", tex: "4+7+5=16 \\to 7 \\quad \\checkmark" },
      ],
    },
    {
      kind: "callout" as const,
      tone: "tip" as const,
      title: "Negative check value",
      content: "Just add 9 to it. Working mod 9, $-2$ and $7$ are the same thing.",
    },
    {
      kind: "text" as const,
      content:
        "This is the same casting-out-nines idea used to check addition — reduce every number involved, do the same operation on the reduced digits, and compare.",
    },
    {
      kind: "example" as const,
      prompt: "Check $523 - 198 = 325$ both ways.",
      solution: [
        { text: "Add back.", tex: "325 + 198 = 523 \\quad \\checkmark" },
        {
          text: "Cast out nines.",
          tex: "523 \\to 5+2+3=10 \\to 1 \\qquad 198 \\to 1+9+8=18 \\to 0 \\qquad 1 - 0 = 1",
        },
        { text: "Reduce the claimed answer and compare.", tex: "325 \\to 3+2+5=10 \\to 1 \\quad \\checkmark" },
      ],
    },
  ],
};

// ---------------------------------------------------------------------------
// Practice: fast-subtraction-complements
// ---------------------------------------------------------------------------

const COMPLEMENT_BASES = [100, 1000] as const;

const fastSubtractionComplements: PracticeSet = {
  id: "fast-subtraction-complements",
  title: "Complements via Nikhilam",
  difficulty: 1,
  generate(rng): Question {
    const base = rng.pick(COMPLEMENT_BASES);
    let n: number;
    do {
      n = base === 100 ? rng.int(10, 99) : rng.int(100, 999);
    } while (n % 10 === 0);
    const complement = base - n;
    const digits = String(n).split("");
    const parts = digits.map((digitStr, i) => {
      const digit = Number(digitStr);
      return i === digits.length - 1 ? `10 - ${digit} = ${10 - digit}` : `9 - ${digit} = ${9 - digit}`;
    });
    const resultDigits = digits
      .map((digitStr, i) => {
        const digit = Number(digitStr);
        return i === digits.length - 1 ? 10 - digit : 9 - digit;
      })
      .join("");
    return {
      id: `fast-subtraction-complement-${base}-${n}`,
      prompt: `Find the complement of $${n}$ to $${base}$ using the Nikhilam rule (all from 9, only the last from 10).`,
      answer: String(complement),
      explanation: [
        { text: `Apply "all from 9, only the last from 10" to each digit of ${n}: ${parts.join(", ")}.` },
        { text: `Read the digits together.`, tex: `${resultDigits} = ${complement}` },
        { text: `Check it adds back to ${base}.`, tex: `${n} + ${complement} = ${base}` },
      ],
    };
  },
};

// ---------------------------------------------------------------------------
// Topic
// ---------------------------------------------------------------------------

export const fastSubtraction: Topic = {
  slug: "fast-subtraction",
  title: "Fast Subtraction",
  blurb:
    "Remove the borrow entirely: round-and-compensate, the Vedic Nikhilam rule, equal addition, and shopkeeper-style counting up.",
  icon: "➖",
  accent: "violet",
  order: 20,
  status: "ready",
  prerequisites: ["fast-addition"],
  lessons: [
    roundAndEqualAdditionLesson,
    nikhilamAndComplementsLesson,
    countUpAndLeftToRightLesson,
    checkingSubtractionLesson,
  ],
  practice: [fastSubtractionComplements],
};
