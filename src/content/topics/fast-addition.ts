import type { PracticeSet, Question, Topic } from "@/content/types";

// ---------------------------------------------------------------------------
// Lessons
// ---------------------------------------------------------------------------

const leftToRightLesson = {
  slug: "left-to-right-and-compensate",
  title: "Left to Right, Round and Compensate",
  summary:
    "Add from the big end instead of the small end, and turn awkward addends into round numbers you can undo.",
  minutes: 6,
  blocks: [
    {
      kind: "text" as const,
      content:
        "Stop adding right-to-left with carries. Work from the big end, round to friendly numbers, and let the digits pair themselves off.",
    },
    {
      kind: "text" as const,
      content:
        "Method 1 — left to right: add the largest place value first and keep a single running total. You always know roughly the answer, and there is nothing to carry backwards.",
    },
    {
      kind: "steps" as const,
      title: "$486 + 357$ from the big end",
      steps: [
        { text: "Hundreds first.", tex: "400 + 300 = 700" },
        { text: "Add the tens to the running total.", tex: "700 + (80 + 50) = 830" },
        { text: "Add the units to finish.", tex: "830 + (6 + 7) = 843" },
      ],
    },
    {
      kind: "example" as const,
      prompt: "Add $3456 + 2789$ from the big end.",
      solution: [
        { text: "Thousands.", tex: "3000 + 2000 = 5000" },
        { text: "Hundreds.", tex: "5000 + (400 + 700) = 6100" },
        { text: "Tens.", tex: "6100 + (50 + 80) = 6230" },
        { text: "Units.", tex: "6230 + (6 + 9) = 6245" },
      ],
    },
    {
      kind: "callout" as const,
      tone: "tip" as const,
      title: "Why it wins",
      content:
        "You can stop halfway through and still have a good estimate. Right-to-left gives you nothing until the very last step.",
    },
    {
      kind: "text" as const,
      content:
        "Method 2 — round and compensate: push one number to the nearest 10, 100 or 1000, then give back what you borrowed.",
    },
    {
      kind: "math" as const,
      tex: "a + b = a + (b + d) - d \\quad \\text{where } b + d \\text{ is round}",
    },
    {
      kind: "steps" as const,
      title: "$487 + 298$",
      steps: [
        { text: "298 is 2 short of 300, so add 300 and give back 2." },
        { text: "Write the shortcut.", tex: "487 + 298 = 487 + 300 - 2" },
        { text: "Work it through.", tex: "787 - 2 = 785" },
      ],
    },
    {
      kind: "example" as const,
      prompt: "Use round and compensate on $1256 + 995$.",
      solution: [
        { text: "995 is 5 short of 1000." },
        { text: "Write the shortcut.", tex: "1256 + 995 = 1256 + 1000 - 5" },
        { text: "Work it through.", tex: "2256 - 5 = 2251" },
      ],
    },
    {
      kind: "callout" as const,
      tone: "key" as const,
      title: "Shop rule",
      content:
        "Anything ending in 8, 9, 98, 99 or 995 should never be added digit-by-digit — round it up and hand back the difference. It even works with decimals: $6.75 + 3.99 = 6.75 + 4 - 0.01 = 10.74$.",
    },
  ],
};

const bridgeAndPatternsLesson = {
  slug: "bridge-hunt-and-doubles",
  title: "Bridge Through Ten, Hunt for Tens, Near-Doubles",
  summary:
    "Three ways to reshape an addition before doing any arithmetic: land on a round number, spot hidden tens, or lean on a doubling fact.",
  minutes: 6,
  blocks: [
    {
      kind: "text" as const,
      content:
        "Method 3 — bridge through ten: split the second number so the first one lands exactly on a ten or hundred, then add what is left over.",
    },
    {
      kind: "steps" as const,
      title: "$47 + 8$",
      steps: [
        { text: "Split 8 into the piece that completes 47 to 50, and the rest.", tex: "8 = 3 + 5" },
        { text: "Land on the round number first.", tex: "47 + 3 = 50" },
        { text: "Add the remainder.", tex: "50 + 5 = 55" },
      ],
    },
    {
      kind: "example" as const,
      prompt: "Bridge through ten on $268 + 47$.",
      solution: [
        { text: "Split 47 into the piece that completes 268 to 300, and the rest.", tex: "47 = 32 + 15" },
        { text: "Land on the round number first.", tex: "268 + 32 = 300" },
        { text: "Add the remainder.", tex: "300 + 15 = 315" },
      ],
    },
    {
      kind: "text" as const,
      content:
        "Method 4 — hunt for tens: when adding a long column, do not go in order. Scan for pairs that make 10 (or 100), tick them off, then add the leftovers.",
    },
    {
      kind: "example" as const,
      prompt: "Add the column $7, 3, 8, 2, 6, 4, 9, 1, 5, 5$ by hunting for tens.",
      solution: [
        { text: "Scan the column for pairs that make 10 instead of adding in order." },
        {
          text: "Five such pairs are hiding in this list.",
          tex: "7+3=10,\\ 8+2=10,\\ 6+4=10,\\ 9+1=10,\\ 5+5=10",
        },
        {
          text: "Five pairs of ten is a total of 50 — read in one sweep instead of nine additions.",
          tex: "5 \\times 10 = 50",
        },
      ],
    },
    {
      kind: "callout" as const,
      tone: "tip" as const,
      title: "Pairs worth knowing cold",
      content: "$1+9,\\ 2+8,\\ 3+7,\\ 4+6,\\ 5+5$ and their hundred cousins $25+75,\\ 40+60,\\ 15+85$.",
    },
    {
      kind: "text" as const,
      content:
        "Method 5 — doubles and near-doubles: the brain stores doubles as facts, not calculations. Convert a hard sum into a double plus a small nudge.",
    },
    {
      kind: "math" as const,
      tex: "a + b \\approx 2a + (b - a) \\quad \\text{when } a \\approx b",
    },
    {
      kind: "steps" as const,
      title: "$68 + 71$",
      steps: [
        { text: "68 and 71 are close together — double the smaller one." },
        { text: "Add the small remainder.", tex: "68 + 71 = (68 + 68) + 3" },
        { text: "Finish it off.", tex: "136 + 3 = 139" },
      ],
    },
    {
      kind: "example" as const,
      prompt: "Use a near-double on $350 + 349$.",
      solution: [
        { text: "349 is 1 less than 350." },
        { text: "Double 350 and take away 1.", tex: "350 + 349 = 700 - 1 = 699" },
      ],
    },
  ],
};

const addingARunLesson = {
  slug: "adding-a-run",
  title: "Adding a Run of Numbers",
  summary:
    "A run of evenly spaced numbers is a multiplication in disguise — Gauss's pairing trick turns a long sum into one product.",
  minutes: 5,
  blocks: [
    {
      kind: "text" as const,
      content:
        "Gauss's trick: pair the smallest term with the largest. Every pair has the same sum, so a long addition collapses into a single multiplication.",
    },
    {
      kind: "table" as const,
      headers: ["Series", "Formula", "Example"],
      rows: [
        ["$1 + 2 + \\dots + n$", "$n(n+1)/2$", "$1 \\dots 40 = 40 \\times 41 / 2 = 820$"],
        ["First $n$ odd numbers", "$n^2$", "$1+3+5+7+9 = 5^2 = 25$"],
        ["First $n$ even numbers", "$n(n+1)$", "$2+4+6+8 = 4 \\times 5 = 20$"],
        ["Any evenly-spaced run", "$(n/2)(\\text{first}+\\text{last})$", "$21 \\dots 30 = 5(51) = 255$"],
      ],
      caption: "Four families of run, each reduced to one multiplication.",
    },
    {
      kind: "example" as const,
      prompt: "Add every whole number from 1 to 40.",
      solution: [
        { text: "This is the triangular-number formula with $n = 40$.", tex: "n(n+1)/2" },
        {
          text: "$40 \\times 41 = 1640$, and half of that is 820.",
          tex: "1 + 2 + \\dots + 40 = \\dfrac{40 \\times 41}{2} = 820",
        },
      ],
    },
    {
      kind: "steps" as const,
      title: "Any evenly-spaced run: $21 + 22 + \\dots + 30$",
      steps: [
        { text: "There are 10 terms, pairing the smallest with the largest." },
        { text: "Pair the ends: $21+30 = 51$, and every other pair also sums to 51." },
        { text: "Five pairs of 51.", tex: "21 + 22 + \\dots + 30 = 5 \\times 51 = 255" },
      ],
    },
    {
      kind: "example" as const,
      prompt: "Add the first 5 odd numbers: $1+3+5+7+9$.",
      solution: [
        { text: "The first $n$ odd numbers always add to $n^2$." },
        { text: "There are 5 terms here.", tex: "1+3+5+7+9 = 5^2 = 25" },
      ],
    },
    {
      kind: "callout" as const,
      tone: "key" as const,
      title: "Why pairing works",
      content:
        "In an evenly-spaced run, every pair taken symmetrically from the two ends has the same total, so $n$ terms become $n/2$ identical pairs — a multiplication, not a long addition.",
    },
  ],
};

const castingOutNinesLesson = {
  slug: "casting-out-nines",
  title: "Check Your Answer: Casting Out Nines",
  summary:
    "Reduce every number to its digit root and check the reduced sums still match — a three-second sanity test for addition.",
  minutes: 4,
  blocks: [
    {
      kind: "text" as const,
      content:
        "Replace every number by its digit sum, reduced again and again until one digit is left (and treat a 9 as a 0). If the check fails, the answer is definitely wrong; if it passes, it is almost certainly right — and it takes three seconds.",
    },
    {
      kind: "math" as const,
      tex: "n \\equiv (\\text{digit sum of } n) \\pmod 9",
      caption: "Every number is congruent to its digit sum, mod 9 — that is why repeated digit-summing survives addition.",
    },
    {
      kind: "steps" as const,
      title: "Check $486 + 357 = 843$",
      steps: [
        { text: "Reduce 486.", tex: "4+8+6 = 18 \\to 1+8 = 9 \\to 0" },
        { text: "Reduce 357.", tex: "3+5+7 = 15 \\to 1+5 = 6" },
        { text: "Add the reduced digits.", tex: "0 + 6 = 6" },
        { text: "Reduce the claimed answer and compare.", tex: "8+4+3 = 15 \\to 1+5 = 6 \\quad \\checkmark" },
      ],
    },
    {
      kind: "callout" as const,
      tone: "warn" as const,
      title: "What it will not catch",
      content:
        "Casting out nines will not catch a transposition (two digits swapped round), because swapping digits never changes the digit sum. It catches wrong-magnitude errors, not reordered ones.",
    },
    {
      kind: "callout" as const,
      tone: "tip" as const,
      title: "Works on more than addition",
      content:
        "The same reduce-and-compare check works for subtraction and multiplication too — reduce every number involved, do the same operation on the reduced digits, and compare.",
    },
    {
      kind: "example" as const,
      prompt: "Check whether $268 + 47 = 315$ is plausible.",
      solution: [
        { text: "Reduce each number to a digit root.", tex: "268 \\to 2+6+8=16 \\to 7 \\qquad 47 \\to 4+7=11 \\to 2" },
        { text: "Add the reduced digits.", tex: "7 + 2 = 9 \\to 0" },
        { text: "Reduce the claimed answer.", tex: "315 \\to 3+1+5 = 9 \\to 0 \\quad \\checkmark" },
        { text: "0 matches 0, so the answer passes the check." },
      ],
    },
  ],
};

// ---------------------------------------------------------------------------
// Practice: fast-addition-round-adjust
// ---------------------------------------------------------------------------

const ROUND_TARGETS = [100, 200, 300, 400, 500, 600, 700, 800, 900, 1000] as const;

const fastAdditionRoundAdjust: PracticeSet = {
  id: "fast-addition-round-adjust",
  title: "Round and adjust",
  difficulty: 1,
  generate(rng): Question {
    const round = rng.pick(ROUND_TARGETS);
    const d = rng.int(1, 5);
    const b = round - d;
    const a = rng.int(100, 899);
    const sum = a + b;
    return {
      id: `fast-addition-round-adjust-${a}-${b}`,
      prompt: `Add using round-and-adjust: $${a} + ${b}$`,
      answer: String(sum),
      explanation: [
        { text: `${b} is just ${d} short of ${round}, so add ${round} instead and give back ${d}.` },
        { text: `Write the shortcut.`, tex: `${a} + ${b} = ${a} + ${round} - ${d}` },
        { text: `Add the round number.`, tex: `${a} + ${round} = ${a + round}` },
        { text: `Give back the ${d}.`, tex: `${a + round} - ${d} = ${sum}` },
      ],
    };
  },
};

// ---------------------------------------------------------------------------
// Practice: fast-addition-casting-nines
// ---------------------------------------------------------------------------

function digitRoot(n: number): number {
  let x = Math.abs(Math.trunc(n));
  while (x > 9) {
    x = String(x)
      .split("")
      .reduce((sum, digit) => sum + Number(digit), 0);
  }
  return x === 9 ? 0 : x;
}

const fastAdditionCastingNines: PracticeSet = {
  id: "fast-addition-casting-nines",
  title: "Casting out nines",
  difficulty: 2,
  generate(rng): Question {
    const a = rng.int(100, 899);
    const b = rng.int(100, 899);
    const correct = a + b;
    const offsets = [-10, 1, 2];
    const distractors = offsets.map((offset) => correct + offset);
    const choices = rng.shuffle([String(correct), ...distractors.map(String)]);
    const rootA = digitRoot(a);
    const rootB = digitRoot(b);
    const checkSum = digitRoot(rootA + rootB);
    return {
      id: `fast-addition-casting-nines-${a}-${b}`,
      prompt: `You are checking $${a} + ${b}$. Casting out nines, which of these results could be the correct sum?`,
      choices,
      answer: String(correct),
      explanation: [
        {
          text: `Reduce each addend to a digit root (treat 9 as 0).`,
          tex: `${a} \\to ${rootA} \\qquad ${b} \\to ${rootB}`,
        },
        { text: `Add the reduced digits.`, tex: `${rootA} + ${rootB} \\to ${checkSum}` },
        {
          text: `Only $${correct}$ also reduces to ${checkSum}, so it is the one that passes the check.`,
          tex: `${correct} \\to ${digitRoot(correct)}`,
        },
      ],
    };
  },
};

// ---------------------------------------------------------------------------
// Topic
// ---------------------------------------------------------------------------

export const fastAddition: Topic = {
  slug: "fast-addition",
  title: "Fast Addition",
  blurb:
    "Add from the big end, round-and-adjust awkward numbers, and check your work in seconds with casting out nines.",
  icon: "➕",
  accent: "sky",
  order: 10,
  status: "ready",
  lessons: [leftToRightLesson, bridgeAndPatternsLesson, addingARunLesson, castingOutNinesLesson],
  practice: [fastAdditionRoundAdjust, fastAdditionCastingNines],
};
