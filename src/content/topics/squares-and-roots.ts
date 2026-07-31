import type { PracticeSet, Question, Topic } from "@/content/types";

// ---------------------------------------------------------------------------
// Reference data
// ---------------------------------------------------------------------------

/** n -> n^2 for n = 1..30, the sheet's "learn these by sight" table. */
const SQUARES: { n: number; square: number }[] = Array.from({ length: 30 }, (_, i) => {
  const n = i + 1;
  return { n, square: n * n };
});

/** n -> n^3 for n = 1..15. */
const CUBES: { n: number; cube: number }[] = Array.from({ length: 15 }, (_, i) => {
  const n = i + 1;
  return { n, cube: n * n * n };
});

/** Last digit of a perfect cube -> last digit of its cube root (unique, no clashes). */
const CUBE_LAST_DIGIT_TO_ROOT: Record<number, number> = {
  0: 0,
  1: 1,
  2: 8,
  3: 7,
  4: 4,
  5: 5,
  6: 6,
  7: 3,
  8: 2,
  9: 9,
};

// ---------------------------------------------------------------------------
// Lessons
// ---------------------------------------------------------------------------

const squaresLesson = {
  slug: "squares-and-perfect-squares",
  title: "Squares and Perfect Squares",
  summary: "Squaring builds a number up, and the first thirty squares are worth knowing by sight.",
  minutes: 6,
  blocks: [
    {
      kind: "text" as const,
      content:
        "Squaring builds a number up; rooting takes it back down. Knowing the first thirty squares by sight is the single highest-value memorisation in school arithmetic.",
    },
    {
      kind: "table" as const,
      headers: ["n", "n²"],
      rows: SQUARES.map(({ n, square }) => [String(n), String(square)]),
      caption: "Learn these by sight: n² for n = 1 to 30.",
    },
    {
      kind: "callout" as const,
      tone: "tip" as const,
      title: "Why odd numbers make squares",
      content:
        "$1 = 1^2$, $1+3=4=2^2$, $1+3+5=9=3^2$, $1+3+5+7=16=4^2$ — each L-shape adds the next odd number. The sum of the first $n$ odd numbers is exactly $n^2$.",
    },
    {
      kind: "math" as const,
      tex: "1 + 3 + 5 + \\cdots + (2n-1) = n^2",
      caption: "The odd-number sum identity behind every perfect square.",
    },
    {
      kind: "steps" as const,
      title: "Next square, fast",
      steps: [
        { text: "You don't have to multiply from scratch to get the next square." },
        { text: "The rule: the next square equals the current square plus $n$ plus $n+1$.", tex: "(n+1)^2 = n^2 + n + (n+1)" },
        { text: "From $25^2 = 625$: $26^2 = 625 + 25 + 26 = 676$.", tex: "26^2 = 625 + 25 + 26 = 676" },
      ],
    },
    {
      kind: "callout" as const,
      tone: "key" as const,
      title: "Spotting a perfect square",
      content:
        "Last digit is only ever 0, 1, 4, 5, 6 or 9 — anything ending in 2, 3, 7 or 8 is never a perfect square. Trailing zeros come in pairs (400 is fine, 4000 is not). The digit sum reduces to 1, 4, 7 or 9. A perfect square has an odd number of factors; every other number has an even number.",
    },
    {
      kind: "example" as const,
      prompt: "Square a number near a round base: find $98^2$ and $103^2$ without long multiplication.",
      solution: [
        { text: "98 is 2 below 100 (a deficiency of 2). Subtract the deficiency, then append its square." },
        { text: "$(98-2) \\,|\\, 2^2 = 96 \\,|\\, 04$, so $98^2 = 9604$.", tex: "98^2 = 9604" },
        { text: "103 is 3 above 100 (a surplus of 3). Add the surplus, then append its square." },
        { text: "$(103+3) \\,|\\, 3^2 = 106 \\,|\\, 09$, so $103^2 = 10609$.", tex: "103^2 = 10609" },
      ],
    },
    {
      kind: "math" as const,
      tex: "(a+b)^2 = a^2 + 2ab + b^2 \\qquad (a-b)^2 = a^2 - 2ab + b^2 \\qquad a^2 - b^2 = (a+b)(a-b)",
      caption: "The three identities the near-a-base shortcut above is built from.",
    },
  ],
};

const rootsLesson = {
  slug: "finding-square-roots",
  title: "Finding Square Roots",
  summary: "Long division finds the root of any number; prime factorisation is the fast route for perfect squares.",
  minutes: 7,
  blocks: [
    {
      kind: "text" as const,
      content:
        "Two methods cover every square root you'll meet: long division works on any number, perfect square or not; prime factorisation is quicker but only works cleanly on perfect squares.",
    },
    {
      kind: "text" as const,
      content:
        "Long division method: pair the digits from the right. Find the largest square at most the leftmost pair — that gives the first digit of the root and a remainder. Bring down the next pair. Double the answer so far, and find the digit $d$ that makes $(\\text{doubled answer})d \\times d$ at most the new remainder. Repeat until no digits remain.",
    },
    {
      kind: "example" as const,
      prompt: "Find $\\sqrt{1849}$ by long division.",
      solution: [
        { text: "Pair the digits from the right.", tex: "18 \\,|\\, 49" },
        { text: "The largest square $\\le 18$ is $16 = 4^2$, so the first digit is 4 with remainder 2." },
        { text: "Bring down 49 to make 249. Double the answer so far (4) to get 8_.", tex: "249" },
        { text: "Find $d$ with $(8d) \\times d \\le 249$: $83 \\times 3 = 249$ exactly, so the next digit is 3." },
        { text: "Remainder 0 — done.", tex: "\\sqrt{1849} = 43" },
      ],
    },
    {
      kind: "text" as const,
      content:
        "Prime factorisation method: break the number into primes, pair them up, and take one factor from each pair.",
    },
    {
      kind: "example" as const,
      prompt: "Find $\\sqrt{1764}$ by prime factorisation.",
      solution: [
        { text: "Factorise into primes.", tex: "1764 = 2 \\times 2 \\times 3 \\times 3 \\times 7 \\times 7 = 2^2 \\times 3^2 \\times 7^2" },
        { text: "Take one factor from each pair and multiply them.", tex: "\\sqrt{1764} = 2 \\times 3 \\times 7 = 42" },
      ],
    },
    {
      kind: "callout" as const,
      tone: "warn" as const,
      title: "An unpaired prime",
      content:
        "If any prime is left without a partner after pairing, the number is not a perfect square — there's no whole-number root to extract.",
    },
    {
      kind: "callout" as const,
      tone: "key" as const,
      title: "Estimating a root",
      content:
        "Trap the number between two squares you know. $\\sqrt{50}$: $49 < 50 < 64$, so $7 < \\sqrt{50} < 8$ — and since 50 is barely past 49, $\\sqrt{50}$ is just above 7, about $7.07$. $\\sqrt{200}$: $196 < 200 < 225$, so $14 < \\sqrt{200} < 15 \\approx 14.14$.",
    },
    {
      kind: "callout" as const,
      tone: "tip" as const,
      title: "Digit count shortcut",
      content:
        "A number with $n$ digits has a square root with $n/2$ digits, rounded up. A 5-digit number always has a 3-digit root.",
    },
  ],
};

const cubesLesson = {
  slug: "cubes-and-cube-roots",
  title: "Cubes and Cube Roots",
  summary: "The cubes table up to 15³, cube roots by prime triples, and a two-second trick for any perfect cube.",
  minutes: 7,
  blocks: [
    {
      kind: "text" as const,
      content:
        "A cube is a number multiplied by itself three times, $n^3 = n \\times n \\times n$. The first fifteen cubes are worth knowing the way the first thirty squares are.",
    },
    {
      kind: "table" as const,
      headers: ["n", "n³"],
      rows: CUBES.map(({ n, cube }) => [String(n), String(cube)]),
      caption: "n³ for n = 1 to 15.",
    },
    {
      kind: "text" as const,
      content:
        "Cube roots factorise the same way square roots do, but in groups of three instead of two: break the number into primes, and take one factor from each triple.",
    },
    {
      kind: "example" as const,
      prompt: "Find $\\sqrt[3]{3375}$ by prime factorisation.",
      solution: [
        { text: "Factorise into primes.", tex: "3375 = 3^3 \\times 5^3" },
        { text: "Take one factor from each triple.", tex: "\\sqrt[3]{3375} = 3 \\times 5 = 15" },
      ],
    },
    {
      kind: "callout" as const,
      tone: "key" as const,
      title: "Cube roots in two seconds",
      content:
        "For any perfect cube up to 6 digits, the last digit of the cube gives you the last digit of the root — and no two digits clash, so the mapping is unique.",
    },
    {
      kind: "table" as const,
      headers: ["Cube ends in", "0", "1", "2", "3", "4", "5", "6", "7", "8", "9"],
      rows: [["Root ends in", "0", "1", "8", "7", "4", "5", "6", "3", "2", "9"]],
      caption: "The last-digit map that makes two-second cube roots possible.",
    },
    {
      kind: "example" as const,
      prompt: "Find $\\sqrt[3]{17576}$ using the two-second method.",
      solution: [
        { text: "Chop off the last three digits: the left block gives the tens digit, the right gives the units digit.", tex: "17576 \\to 17 \\,|\\, 576" },
        { text: "Largest cube $\\le 17$ is $8 = 2^3$, so the tens digit is 2." },
        { text: "576 ends in 6, and a cube ending in 6 has a root ending in 6, so the units digit is 6." },
        { text: "Combine the digits and check.", tex: "\\sqrt[3]{17576} = 26 \\qquad (26^3 = 17576)" },
      ],
    },
    {
      kind: "example" as const,
      prompt: "Find $\\sqrt[3]{54872}$ using the two-second method.",
      solution: [
        { text: "Chop off the last three digits.", tex: "54872 \\to 54 \\,|\\, 872" },
        { text: "Largest cube $\\le 54$ is $27 = 3^3$ (since $27 \\le 54 < 64$), so the tens digit is 3." },
        { text: "872 ends in 2, and a cube ending in 2 has a root ending in 8, so the units digit is 8." },
        { text: "Combine the digits and check.", tex: "\\sqrt[3]{54872} = 38 \\qquad (38^3 = 54872)" },
      ],
    },
  ],
};

// ---------------------------------------------------------------------------
// Practice: squares-recall
// ---------------------------------------------------------------------------

const squaresRecall: PracticeSet = {
  id: "squares-recall",
  title: "Recall a square",
  difficulty: 1,
  generate(rng): Question {
    const n = rng.int(2, 29);
    const correct = n * n;
    const distractors = [(n - 1) * (n - 1), (n + 1) * (n + 1), n * (n + 1)];
    const choiceSet = Array.from(new Set([correct, ...distractors]));
    // Guard against a rare collision by nudging with the next candidate.
    let extra = n * (n + 2);
    while (choiceSet.length < 4) {
      if (!choiceSet.includes(extra)) choiceSet.push(extra);
      extra += 1;
    }
    const choices = rng.shuffle(choiceSet.slice(0, 4).map(String));
    return {
      id: `squares-recall-${n}`,
      prompt: `What is $${n}^2$?`,
      choices,
      answer: String(correct),
      explanation: [
        { text: `Squaring means multiplying a number by itself.` },
        { text: `$${n}^2 = ${n} \\times ${n} = ${correct}$`, tex: `${n}^2 = ${correct}` },
      ],
    };
  },
};

// ---------------------------------------------------------------------------
// Practice: estimate-square-root
// ---------------------------------------------------------------------------

interface EstimateCase {
  n: number;
  floorN: number;
  ceilN: number;
  correct: string;
  choices: string[];
}

const ESTIMATE_CASES: EstimateCase[] = [
  { n: 10, floorN: 3, ceilN: 4, correct: "3.2", choices: ["3.2", "3.0", "4.0", "3.1"] },
  { n: 20, floorN: 4, ceilN: 5, correct: "4.5", choices: ["4.5", "4.0", "5.0", "4.4"] },
  { n: 30, floorN: 5, ceilN: 6, correct: "5.5", choices: ["5.5", "5.0", "6.0", "5.4"] },
  { n: 40, floorN: 6, ceilN: 7, correct: "6.3", choices: ["6.3", "6.0", "7.0", "6.4"] },
  { n: 50, floorN: 7, ceilN: 8, correct: "7.1", choices: ["7.1", "7.0", "8.0", "7.2"] },
  { n: 60, floorN: 7, ceilN: 8, correct: "7.7", choices: ["7.7", "7.0", "8.0", "7.8"] },
  { n: 70, floorN: 8, ceilN: 9, correct: "8.4", choices: ["8.4", "8.0", "9.0", "8.3"] },
  { n: 80, floorN: 8, ceilN: 9, correct: "8.9", choices: ["8.9", "8.0", "9.0", "9.1"] },
  { n: 90, floorN: 9, ceilN: 10, correct: "9.5", choices: ["9.5", "9.0", "10.0", "9.4"] },
  { n: 120, floorN: 10, ceilN: 11, correct: "11.0", choices: ["11.0", "10.0", "10.5", "10.9"] },
  { n: 150, floorN: 12, ceilN: 13, correct: "12.2", choices: ["12.2", "12.0", "13.0", "12.3"] },
  { n: 180, floorN: 13, ceilN: 14, correct: "13.4", choices: ["13.4", "13.0", "14.0", "13.5"] },
  { n: 200, floorN: 14, ceilN: 15, correct: "14.1", choices: ["14.1", "14.0", "15.0", "14.2"] },
  { n: 250, floorN: 15, ceilN: 16, correct: "15.8", choices: ["15.8", "15.0", "16.0", "15.9"] },
  { n: 300, floorN: 17, ceilN: 18, correct: "17.3", choices: ["17.3", "17.0", "18.0", "17.4"] },
];

const estimateSquareRoot: PracticeSet = {
  id: "estimate-square-root",
  title: "Estimate a square root",
  difficulty: 2,
  generate(rng): Question {
    const c = rng.pick(ESTIMATE_CASES);
    const floorSq = c.floorN * c.floorN;
    const ceilSq = c.ceilN * c.ceilN;
    return {
      id: `estimate-square-root-${c.n}`,
      prompt: `Estimate $\\sqrt{${c.n}}$ to the nearest tenth.`,
      choices: rng.shuffle(c.choices),
      answer: c.correct,
      explanation: [
        { text: `Trap ${c.n} between two squares you know: $${floorSq} < ${c.n} < ${ceilSq}$.`, tex: `${floorSq} < ${c.n} < ${ceilSq}` },
        { text: `So $${c.floorN} < \\sqrt{${c.n}} < ${c.ceilN}$.`, tex: `${c.floorN} < \\sqrt{${c.n}} < ${c.ceilN}` },
        { text: `${c.n} sits closer to one end than the other, giving $\\sqrt{${c.n}} \\approx ${c.correct}$.` },
      ],
    };
  },
};

// ---------------------------------------------------------------------------
// Practice: cube-root-perfect
// ---------------------------------------------------------------------------

const CUBE_ROOT_VALUES: number[] = Array.from({ length: 90 }, (_, i) => i + 10); // 10..99

const cubeRootPerfect: PracticeSet = {
  id: "cube-root-perfect",
  title: "Cube root of a perfect cube",
  difficulty: 2,
  generate(rng): Question {
    const r = rng.pick(CUBE_ROOT_VALUES);
    const cube = r * r * r;
    const tens = Math.floor(r / 10);
    const units = r % 10;
    const leftBlock = Math.floor(cube / 1000);
    const rightBlock = cube % 1000;
    const cubeLastDigit = cube % 10;
    return {
      id: `cube-root-perfect-${r}`,
      prompt: `Find $\\sqrt[3]{${cube}}$.`,
      answer: String(r),
      explanation: [
        { text: `Chop off the last three digits: the left block gives the tens digit, the right gives the units digit.`, tex: `${cube} \\to ${leftBlock} \\,|\\, ${rightBlock.toString().padStart(3, "0")}` },
        { text: `Largest cube $\\le ${leftBlock}$ is $${tens}^3 = ${tens ** 3}$, so the tens digit is ${tens}.` },
        { text: `The right block ends in ${cubeLastDigit}, and a cube ending in ${cubeLastDigit} has a root ending in ${CUBE_LAST_DIGIT_TO_ROOT[cubeLastDigit]}, so the units digit is ${units}.` },
        { text: `Combine the digits: $\\sqrt[3]{${cube}} = ${r}$.`, tex: `\\sqrt[3]{${cube}} = ${r}` },
      ],
    };
  },
};

// ---------------------------------------------------------------------------
// Topic
// ---------------------------------------------------------------------------

export const squaresAndRoots: Topic = {
  slug: "squares-and-roots",
  title: "Squares, Square Roots & Cube Roots",
  blurb: "The squares and cubes tables worth memorising, plus fast methods for roots — estimation, long division, and the two-second cube-root trick.",
  icon: "√",
  accent: "indigo",
  order: 90,
  status: "ready",
  prerequisites: ["exponents-and-roots"],
  lessons: [squaresLesson, rootsLesson, cubesLesson],
  practice: [squaresRecall, estimateSquareRoot, cubeRootPerfect],
};
