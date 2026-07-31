import type { PracticeSet, Question, Step, Topic } from "@/content/types";

// ---------------------------------------------------------------------------
// Lessons
// ---------------------------------------------------------------------------

const theDivisibilityTestsLesson = {
  slug: "the-divisibility-tests",
  title: "The Divisibility Tests",
  summary: "Ten-plus quick tests tell you whether a number divides exactly, without doing the division.",
  minutes: 7,
  blocks: [
    {
      kind: "text" as const,
      content:
        "Decide whether a number divides exactly without dividing. These rules are the engine behind simplifying fractions, factorising, and finding the HCF fast.",
    },
    {
      kind: "table" as const,
      headers: ["Divisor", "Test", "Example"],
      rows: [
        ["2", "Last digit is 0, 2, 4, 6 or 8", "$34$ ✓, $37$ ✗"],
        ["3", "Digit sum divisible by 3", "$1236 \\to 1+2+3+6=12$ ✓"],
        ["4", "Last two digits divisible by 4", "$7316$ ✓, $7318$ ✗"],
        ["5", "Ends in 0 or 5", "$4785$ ✓"],
        ["6", "Passes the tests for 2 and 3", "$534$ is even ✓ and its digit sum is $12$ ✓"],
        ["7", "Double the last digit, subtract from the rest, repeat", "$1729 \\to 172-18=154 \\to 15-8=7$ ✓"],
        ["8", "Last three digits divisible by 8", "$51240$ ✓"],
        ["9", "Digit sum divisible by 9", "$6534 \\to 6+5+3+4=18$ ✓"],
        ["10", "Ends in 0", "$9870$ ✓"],
        ["11", "Alternating digit sum divisible by 11 (0 counts)", "$3729 \\to 9-2+7-3=11$ ✓"],
        ["12", "Passes the tests for 3 and 4", "$648$: digit sum $18$ ✓, last two digits $48$ ✓"],
        ["13", "Multiply the last digit by 4, add to the rest, repeat", "$2197 \\to 219+28=247 \\to 24+28=52$ ✓"],
        ["15", "Passes the tests for 3 and 5", "$1215$ ✓"],
        ["16", "Last four digits divisible by 16", "$24096$ ✓"],
        ["25", "Ends in 00, 25, 50 or 75", "$8175$ ✓"],
      ],
      caption: "The full set of quick tests — no long division required.",
    },
    {
      kind: "steps" as const,
      title: "The rule for 7, drawn out: $1729$",
      steps: [
        { text: "Chop off the last digit.", tex: "1729 \\to 172 \\text{ and } 9" },
        { text: "Double the chopped digit.", tex: "9 \\times 2 = 18" },
        { text: "Subtract it from the rest.", tex: "172 - 18 = 154" },
        {
          text: "Repeat: chop 4 off 154, double it to 8, then subtract from 15.",
          tex: "15 - 8 = 7",
        },
        {
          text: "7 is in the 7-times table, so 1729 is divisible by 7 — in fact $1729 = 7 \\times 247$.",
          tex: "1729 = 7 \\times 247",
        },
      ],
    },
    {
      kind: "steps" as const,
      title: "The rule for 11, drawn out: $3729$",
      steps: [
        { text: "Alternate the signs of the digits starting from the right-hand end.", tex: "9-2+7-3" },
        { text: "That alternating sum is 11, which is divisible by 11, so 3729 passes.", tex: "9-2+7-3=11" },
        {
          text: "A result of 0 also counts as divisible.",
          tex: "2827 \\to 7-2+8-2=11 \\ \\checkmark, \\quad 1595 \\to 5-9+5-1=0 \\ \\checkmark",
        },
      ],
    },
    {
      kind: "example" as const,
      prompt: "Which of 2, 3, 4, 5, 6, 9 and 10 does $4830$ divide by?",
      solution: [
        { text: "It ends in 0, so it immediately passes the tests for 2, 5 and 10." },
        {
          text: "Digit sum is 15, which is divisible by 3 but not by 9 (15 isn't a multiple of 9).",
          tex: "4+8+3+0=15",
        },
        { text: "It passes both the 2-test and the 3-test, so it also passes the 6-test." },
        { text: "Its last two digits, 30, are not divisible by 4, so it fails the 4-test." },
        { text: "4830 divides by 2, 3, 5, 6 and 10 — not by 4 or 9." },
      ],
    },
    {
      kind: "callout" as const,
      tone: "key" as const,
      title: "Order to try",
      content:
        "2 → 5 → 3 → 11 → 7 → 13. The first four are instant checks; save the two-step rules (7 and 13) for last.",
    },
  ],
};

const buildingBiggerRulesLesson = {
  slug: "building-bigger-rules",
  title: "Composite Divisors and the Powers-of-2-and-5 Pattern",
  summary: "Test a composite divisor by splitting it into co-prime factors — but watch for the split that double-counts a shared factor.",
  minutes: 6,
  blocks: [
    {
      kind: "text" as const,
      content:
        "To test a composite divisor, split it into factors that are co-prime (share no common factor) and test each one separately.",
    },
    {
      kind: "example" as const,
      prompt: "Is $648$ divisible by 12?",
      solution: [
        { text: "12 = 3 × 4, and 3 and 4 are co-prime, so testing both is valid.", tex: "12 = 3 \\times 4" },
        { text: "Digit sum of 648 is 18, divisible by 3.", tex: "6+4+8=18" },
        { text: "Last two digits, 48, are divisible by 4.", tex: "48 \\div 4 = 12" },
        { text: "Both tests pass, so 648 is divisible by 12.", tex: "648 = 12 \\times 54" },
      ],
    },
    {
      kind: "callout" as const,
      tone: "warn" as const,
      title: "A split that misfires",
      content:
        "Splitting 12 into 2 and 6 looks reasonable, but it's wrong — 2 and 6 share the factor 2, so the combined test double-counts and can misfire. $18$ is even (passes the 2-test) and divisible by 6 (passes the 6-test), yet $18 \\div 12 = 1.5$, not whole. Always split into genuinely co-prime factors: use 3 and 4 for 12, never 2 and 6.",
    },
    {
      kind: "text" as const,
      content:
        "That's exactly why the correct split for 12 is 3 and 4, not 2 and 6 — 3 and 4 share no common factor, so between them they account for every prime factor of 12 exactly once.",
    },
    {
      kind: "table" as const,
      headers: ["Divisor", "Look at"],
      rows: [
        ["2", "last 1 digit"],
        ["4", "last 2 digits"],
        ["8", "last 3 digits"],
        ["16", "last 4 digits"],
        ["5", "last 1 digit"],
        ["25", "last 2 digits"],
        ["125", "last 3 digits"],
        ["625", "last 4 digits"],
      ],
      caption:
        "For $2^n$ or $5^n$, only the last $n$ digits matter — $10^n$ is already a multiple of both, so everything to the left divides away automatically.",
    },
    {
      kind: "table" as const,
      headers: ["Composite", "Co-prime split"],
      rows: [
        ["14", "2 × 7"],
        ["18", "2 × 9"],
        ["21", "3 × 7"],
        ["24", "3 × 8"],
        ["36", "4 × 9"],
        ["45", "5 × 9"],
      ],
      caption: "Useful splits worth memorising.",
    },
    {
      kind: "callout" as const,
      tone: "tip" as const,
      title: "Where you actually use this",
      content:
        "Simplifying fractions — run 2, 3, 5 down a fraction before reaching for the HCF. Prime factorisation — the rules tell you which prime to try next instead of guessing. Spotting primes — to test if $n$ is prime, only try primes up to $\\sqrt{n}$; for 187, trying 2, 3, 5, 7, 11, 13 finds that 11 works ($187 = 11 \\times 17$). Word problems — \"can 258 sweets be shared equally among 6 children?\" is a divisibility question, not a division one.",
    },
  ],
};

// ---------------------------------------------------------------------------
// Practice: divisibility-test
// ---------------------------------------------------------------------------

const DIVISOR_POOL = [2, 3, 4, 5, 6, 8, 9, 10, 11] as const;

function digitSum(n: number): number {
  return String(n)
    .split("")
    .reduce((total, digit) => total + Number(digit), 0);
}

function alternatingSum(n: number): number {
  const digits = String(n).split("").map(Number).reverse();
  return digits.reduce((total, digit, index) => total + (index % 2 === 0 ? digit : -digit), 0);
}

function explainDivisor(divisor: number, n: number): Step[] {
  switch (divisor) {
    case 2: {
      const last = n % 10;
      return [
        { text: `Look at the last digit of ${n}: ${last}.` },
        { text: `${last} is even, so ${n} is divisible by 2.` },
      ];
    }
    case 3: {
      const sum = digitSum(n);
      return [
        { text: `Add the digits of ${n}.`, tex: `${String(n).split("").join("+")} = ${sum}` },
        { text: `${sum} is divisible by 3, so ${n} is too.` },
      ];
    }
    case 4: {
      const lastTwo = n % 100;
      return [
        { text: `Look at the last two digits of ${n}: ${lastTwo}.` },
        { text: `${lastTwo} is divisible by 4, so ${n} is too.`, tex: `${lastTwo} \\div 4 = ${lastTwo / 4}` },
      ];
    }
    case 5: {
      const last = n % 10;
      return [
        { text: `${n} ends in ${last}.` },
        { text: "A number ending in 0 or 5 is divisible by 5." },
      ];
    }
    case 6: {
      const last = n % 10;
      const sum = digitSum(n);
      return [
        { text: `${n} ends in ${last}, which is even, so it passes the 2-test.` },
        { text: `Its digit sum is ${sum}, divisible by 3, so it also passes the 3-test.`, tex: `${sum} \\div 3 = ${sum / 3}` },
        { text: `Passing both the 2-test and the 3-test means ${n} is divisible by 6.` },
      ];
    }
    case 8: {
      const lastThree = n % 1000;
      return [
        { text: `Look at the last three digits of ${n}: ${lastThree}.` },
        { text: `${lastThree} is divisible by 8, so ${n} is too.`, tex: `${lastThree} \\div 8 = ${lastThree / 8}` },
      ];
    }
    case 9: {
      const sum = digitSum(n);
      return [
        { text: `Add the digits of ${n}.`, tex: `${String(n).split("").join("+")} = ${sum}` },
        { text: `${sum} is divisible by 9, so ${n} is too.` },
      ];
    }
    case 10: {
      return [
        { text: `${n} ends in 0.` },
        { text: "Any number ending in 0 is divisible by 10." },
      ];
    }
    case 11: {
      const sum = alternatingSum(n);
      return [
        { text: `Alternate the signs of the digits of ${n} from the right-hand end.` },
        {
          text: `The alternating sum is ${sum}, which is divisible by 11 (0 counts too), so ${n} is divisible by 11.`,
        },
      ];
    }
    default:
      return [
        { text: `${n} divides exactly by ${divisor}.` },
        { text: `${n} \\div ${divisor} = ${n / divisor}`, tex: `${n} \\div ${divisor} = ${n / divisor}` },
      ];
  }
}

const divisibilityTest: PracticeSet = {
  id: "divisibility-test",
  title: "Spot the exact divisor",
  difficulty: 1,
  generate(rng): Question {
    let divisor: number | null = null;
    let target = 0;
    let distractors: number[] = [];

    for (let attempt = 0; attempt < 30 && divisor === null; attempt++) {
      const candidateDivisor = rng.pick(DIVISOR_POOL);
      const multiplier = rng.int(9, 90);
      const candidateTarget = candidateDivisor * multiplier;
      if (candidateTarget < 100 || candidateTarget > 9999) continue;

      const pool = rng.shuffle(
        DIVISOR_POOL.filter((x) => x !== candidateDivisor && candidateTarget % x !== 0)
      );
      if (pool.length >= 3) {
        divisor = candidateDivisor;
        target = candidateTarget;
        distractors = pool.slice(0, 3);
      }
    }

    // Guaranteed fallback in the vanishingly unlikely case the loop above
    // never lands on a clean candidate: 203 = 7 x 29 shares no factor with
    // any other divisor in the pool, so every other test on it fails.
    if (divisor === null) {
      divisor = 7;
      target = 203;
      distractors = [2, 3, 4];
    }

    const choices = rng.shuffle([String(divisor), ...distractors.map(String)]);

    return {
      id: `divisibility-test-${target}-${divisor}`,
      prompt: `Which of these divides evenly into ${target}?`,
      choices,
      answer: String(divisor),
      explanation: explainDivisor(divisor, target),
    };
  },
};

// ---------------------------------------------------------------------------
// Topic
// ---------------------------------------------------------------------------

export const divisibilityRules: Topic = {
  slug: "divisibility-rules",
  title: "Divisibility Rules",
  blurb: "Ten quick tests that tell you whether a number divides exactly, without doing the division.",
  icon: "🔍",
  accent: "rose",
  order: 50,
  status: "ready",
  prerequisites: ["fast-division"],
  lessons: [theDivisibilityTestsLesson, buildingBiggerRulesLesson],
  practice: [divisibilityTest],
};
