import type { PracticeSet, Question, Step, Topic } from "@/content/types";

// ---------------------------------------------------------------------------
// Lessons
// ---------------------------------------------------------------------------

const multiplierToolkitLesson = {
  slug: "multiplier-toolkit",
  title: "The Multiplier Toolkit",
  summary:
    "Times tables up to 10 are the floor, not the ceiling — nine named shortcuts cover ×4 through ×125 without pen or paper.",
  minutes: 6,
  blocks: [
    {
      kind: "text" as const,
      content:
        "Tables up to 10 are the floor, not the ceiling. The patterns below cover most two-digit multiplication in your head.",
    },
    {
      kind: "table" as const,
      headers: ["×", "Do this instead", "Worked example"],
      rows: [
        ["×4", "Double, double", "$37 \\times 4 \\to 74 \\to 148$"],
        ["×5", "Halve, then ×10", "$68 \\times 5 \\to 34 \\to 340$"],
        ["×8", "Double three times", "$45 \\times 8 \\to 90 \\to 180 \\to 360$"],
        ["×9", "×10, then subtract the number", "$47 \\times 9 = 470 - 47 = 423$"],
        ["×15", "×10, then add half of that", "$36 \\times 15 = 360 + 180 = 540$"],
        ["×25", "×100, then ÷4", "$84 \\times 25 = 8400 \\div 4 = 2100$"],
        ["×50", "×100, then ÷2", "$46 \\times 50 = 4600 \\div 2 = 2300$"],
        ["×99", "×100, then subtract the number", "$63 \\times 99 = 6300 - 63 = 6237$"],
        ["×125", "×1000, then ÷8", "$32 \\times 125 = 32000 \\div 8 = 4000$"],
      ],
      caption: "Turn each multiplier into a round-number step plus one easy correction.",
    },
    {
      kind: "steps" as const,
      title: "×9: $47 \\times 9$",
      steps: [
        { text: "Multiply by 10 first.", tex: "47 \\times 10 = 470" },
        { text: "Subtract the original number once.", tex: "470 - 47 = 423" },
      ],
    },
    {
      kind: "example" as const,
      prompt: "Use the ×15 shortcut on $36 \\times 15$.",
      solution: [
        { text: "Multiply by 10.", tex: "36 \\times 10 = 360" },
        { text: "Add half of that (this is ×5 worth) on top.", tex: "360 + 180 = 540" },
      ],
    },
    {
      kind: "steps" as const,
      title: "×8: $45 \\times 8$ by doubling three times",
      steps: [
        { text: "Double once.", tex: "45 \\times 2 = 90" },
        { text: "Double again.", tex: "90 \\times 2 = 180" },
        { text: "Double a third time — that's ×2×2×2 = ×8.", tex: "180 \\times 2 = 360" },
      ],
    },
    {
      kind: "callout" as const,
      tone: "key" as const,
      title: "Halve and double",
      content:
        "Halving one factor while doubling the other never changes the product: $16 \\times 35 = 8 \\times 70 = 4 \\times 140 = 560$.",
    },
  ],
};

const elevenAndNikhilamLesson = {
  slug: "eleven-and-nikhilam",
  title: "×11 by Neighbours, Nikhilam Near a Base",
  summary:
    "Multiplying by 11 is a neighbour-sum away, and Nikhilam turns any pair of numbers hugging a power of ten into a cross-subtraction.",
  minutes: 7,
  blocks: [
    {
      kind: "text" as const,
      content:
        "×11 — add the neighbours: drop the outer digits down unchanged; between them write the sum of each neighbouring pair.",
    },
    {
      kind: "steps" as const,
      title: "$35 \\times 11$",
      steps: [
        { text: "Keep the outer digits, 3 and 5, as the ends of the answer." },
        { text: "Write the sum of the two digits in the middle.", tex: "3 + 5 = 8" },
        { text: "Read it together.", tex: "35 \\times 11 = 385" },
      ],
    },
    {
      kind: "example" as const,
      prompt: "Multiply $78 \\times 11$, including the carry.",
      solution: [
        { text: "Outer digits 7 and 8, middle is their sum.", tex: "7 \\ | \\ 7+8 \\ | \\ 8 = 7\\,|15|\\,8" },
        { text: "15 is two digits, so carry the 1 into the digit on its left.", tex: "7+1 = 8" },
        { text: "Read the result.", tex: "78 \\times 11 = 858" },
      ],
    },
    {
      kind: "example" as const,
      prompt: "Multiply the 3-digit number $234 \\times 11$.",
      solution: [
        { text: "Keep the outer digits 2 and 4. Fill in the two middle sums.", tex: "2+3=5, \\quad 3+4=7" },
        { text: "No carries needed here — both sums are single digits.", tex: "234 \\times 11 = 2574" },
      ],
    },
    {
      kind: "text" as const,
      content:
        "Nikhilam — numbers near a base: for numbers hugging 10, 100 or 1000, write each number's deficiency from the base, then cross-subtract and multiply the deficiencies.",
    },
    {
      kind: "steps" as const,
      title: "Nikhilam on $96 \\times 97$ (base 100)",
      steps: [
        { text: "Write each deficiency from 100.", tex: "96 \\to -4 \\qquad 97 \\to -3" },
        { text: "Cross-subtract: take one deficiency off the other number.", tex: "96 - 3 = 93" },
        { text: "Multiply the deficiencies for the right-hand block.", tex: "(-4) \\times (-3) = 12" },
        { text: "Combine the blocks.", tex: "93 \\, | \\, 12 = 9312" },
      ],
    },
    {
      kind: "example" as const,
      prompt: "Use Nikhilam above the base on $103 \\times 104$.",
      solution: [
        { text: "Write each excess over 100.", tex: "103 \\to +3 \\qquad 104 \\to +4" },
        { text: "Cross-subtract (here, cross-add).", tex: "103 + 4 = 107" },
        { text: "Multiply the excesses.", tex: "3 \\times 4 = 12" },
        { text: "Combine the blocks.", tex: "107 \\, | \\, 12 = 10712" },
      ],
    },
    {
      kind: "callout" as const,
      tone: "warn" as const,
      title: "Pad the right-hand block",
      content:
        "The right-hand block must hold as many digits as the base has zeros. For base 100 that is 2 digits, so $4 \\times 2 = 8$ must be written \"08\", not \"8\".",
    },
  ],
};

const crosswiseLesson = {
  slug: "urdhva-tiryagbhyam-crosswise",
  title: "Ūrdhva-Tiryagbhyām: Crosswise Multiplication",
  summary:
    "The general Vedic method — vertically and crosswise — multiplies any two 2-digit numbers in three small steps, no base required.",
  minutes: 6,
  blocks: [
    {
      kind: "text" as const,
      content:
        "Ūrdhva-Tiryagbhyām means \"vertically and crosswise\" — the general Vedic method for multiplying any two 2-digit numbers in three small steps.",
    },
    {
      kind: "math" as const,
      tex: "(10a+b)(10c+d) = 100ac + 10(ad+bc) + bd",
      caption: "The three crosswise steps are just this expansion done left to right: units, cross, tens.",
    },
    {
      kind: "steps" as const,
      title: "$23 \\times 41$",
      steps: [
        { text: "Right (units × units).", tex: "3 \\times 1 = 3" },
        { text: "Cross (outer × outer, plus inner × inner).", tex: "2 \\times 1 + 3 \\times 4 = 14" },
        { text: "Left (tens × tens).", tex: "2 \\times 4 = 8" },
        {
          text: "Combine the blocks, carrying the 1 from 14 into the left column.",
          tex: "8\\,|14|\\,3 \\to (8+1)\\,|4|\\,3 = 943",
        },
      ],
    },
    {
      kind: "example" as const,
      prompt: "Use the crosswise method on $47 \\times 62$.",
      solution: [
        { text: "Right: units × units.", tex: "7 \\times 2 = 14 \\to \\text{write } 4, \\text{ carry } 1" },
        { text: "Cross: outer × outer plus inner × inner, plus the carry.", tex: "4 \\times 2 + 7 \\times 6 = 50,\\ +1 = 51 \\to \\text{write } 1, \\text{ carry } 5" },
        { text: "Left: tens × tens, plus the carry.", tex: "4 \\times 6 = 24,\\ +5 = 29" },
        { text: "Read the blocks together.", tex: "47 \\times 62 = 2914" },
      ],
    },
    {
      kind: "callout" as const,
      tone: "key" as const,
      title: "One method, any base",
      content:
        "Unlike Nikhilam, crosswise multiplication does not care how close the numbers are to a round number — it works the same way for every pair of 2-digit numbers.",
    },
    {
      kind: "callout" as const,
      tone: "tip" as const,
      title: "Carries move left, like long multiplication",
      content:
        "Each block can spill into double digits. Write down the units digit of that block and carry the tens digit into the block immediately on its left, exactly as in column multiplication.",
    },
  ],
};

const squaresAndPatternsLesson = {
  slug: "squares-and-instant-patterns",
  title: "Squares Ending in 5, and Two Instant Patterns",
  summary:
    "Ekādhikena Pūrvena squares a number ending in 5 in one step, and two more patterns turn certain products into a single lookup.",
  minutes: 6,
  blocks: [
    {
      kind: "text" as const,
      content:
        "Squares ending in 5 — Ekādhikena Pūrvena, \"one more than the one before\": take the digits before the 5, multiply by the next number up, then stick 25 on the end.",
    },
    {
      kind: "steps" as const,
      title: "$35^2$",
      steps: [
        { text: "Take the digit before the 5, and the next number up.", tex: "3 \\times 4 = 12" },
        { text: "Stick 25 on the end.", tex: "35^2 = 1225" },
      ],
    },
    {
      kind: "table" as const,
      headers: ["Number", "Digits before 5 × next", "Square"],
      rows: [
        ["35", "3 × 4 = 12", "1225"],
        ["75", "7 × 8 = 56", "5625"],
        ["95", "9 × 10 = 90", "9025"],
        ["105", "10 × 11 = 110", "11025"],
      ],
      caption: "Works for any number ending in 5, however many digits come before it.",
    },
    {
      kind: "text" as const,
      content:
        "Same tens digit, units adding to 10: two 2-digit numbers that share a tens digit and whose units digits add to 10 multiply the same way — tens × next, then units × units.",
    },
    {
      kind: "steps" as const,
      title: "$43 \\times 47$",
      steps: [
        { text: "Same tens digit (4), units add to 10 (3+7).", tex: "4 \\times 5 = 20" },
        { text: "Multiply the units.", tex: "3 \\times 7 = 21" },
        { text: "Combine the blocks.", tex: "43 \\times 47 = 20\\,|\\,21 = 2021" },
      ],
    },
    {
      kind: "example" as const,
      prompt: "Use the same-tens pattern on $91 \\times 99$.",
      solution: [
        { text: "Same tens digit (9), units add to 10 (1+9).", tex: "9 \\times 10 = 90" },
        { text: "Multiply the units, padded to 2 digits.", tex: "1 \\times 9 = 09" },
        { text: "Combine the blocks.", tex: "91 \\times 99 = 90\\,|\\,09 = 9009" },
      ],
    },
    {
      kind: "text" as const,
      content:
        "Equal distance from a round number: when two numbers sit the same distance $d$ above and below a round number $a$, their product is a difference of squares.",
    },
    {
      kind: "math" as const,
      tex: "(a-d)(a+d) = a^2 - d^2",
    },
    {
      kind: "example" as const,
      prompt: "Multiply $48 \\times 52$ as a difference of squares.",
      solution: [
        { text: "48 and 52 are both 2 away from 50.", tex: "48 = 50 - 2, \\quad 52 = 50 + 2" },
        { text: "Apply the identity.", tex: "48 \\times 52 = 50^2 - 2^2 = 2500 - 4 = 2496" },
      ],
    },
  ],
};

// ---------------------------------------------------------------------------
// Practice: fast-multiplication-near-base
// ---------------------------------------------------------------------------

const NEAR_BASE_OPTIONS = [10, 100] as const;

const fastMultiplicationNearBase: PracticeSet = {
  id: "fast-multiplication-near-base",
  title: "Nikhilam: multiply near a base",
  difficulty: 2,
  generate(rng): Question {
    const base = rng.pick(NEAR_BASE_OPTIONS);
    const maxDev = base === 10 ? 3 : 9;
    const side = rng.pick(["below", "above"] as const);
    const devA = rng.int(1, maxDev);
    const devB = rng.int(1, maxDev);
    const da = side === "below" ? -devA : devA;
    const db = side === "below" ? -devB : devB;
    const a = base + da;
    const b = base + db;
    const answer = a * b;
    const zeros = base === 10 ? 1 : 2;
    const rightBlock = da * db;
    const leftBlock = a + db;
    const paddedRight = String(rightBlock).padStart(zeros, "0");
    return {
      id: `fast-multiplication-near-base-${base}-${a}-${b}`,
      prompt: `Multiply using Nikhilam (numbers near ${base}): $${a} \\times ${b}$`,
      answer: String(answer),
      explanation: [
        {
          text: `Write each number's deviation from ${base}: ${a} is ${devA} ${side} ${base}, ${b} is ${devB} ${side} ${base}.`,
          tex: `${a} \\to ${da >= 0 ? "+" : ""}${da} \\qquad ${b} \\to ${db >= 0 ? "+" : ""}${db}`,
        },
        { text: `Cross-subtract: add one number to the other's deviation.`, tex: `${a} + (${db}) = ${leftBlock}` },
        { text: `Multiply the deviations for the right-hand block.`, tex: `${da} \\times ${db} = ${rightBlock}` },
        {
          text: `Combine the blocks (the right block holds ${zeros} digit${zeros > 1 ? "s" : ""}): ${leftBlock} | ${paddedRight} = ${answer}.`,
        },
      ],
    };
  },
};

// ---------------------------------------------------------------------------
// Practice: fast-multiplication-eleven
// ---------------------------------------------------------------------------

function elevenBreakdown(n: number) {
  const digits = String(n).split("").map(Number);
  const d = digits.length;
  const rawBlocks: number[] = [digits[0]];
  for (let i = 1; i < d; i++) rawBlocks.push(digits[i - 1] + digits[i]);
  rawBlocks.push(digits[d - 1]);

  const blocks = [...rawBlocks];
  for (let i = blocks.length - 2; i >= 1; i--) {
    if (blocks[i] >= 10) {
      blocks[i] -= 10;
      blocks[i - 1] += 1;
    }
  }
  return { rawBlocks, blocks };
}

const ELEVEN_DIGIT_COUNTS = [2, 3] as const;

const fastMultiplicationEleven: PracticeSet = {
  id: "fast-multiplication-eleven",
  title: "Multiply by 11",
  difficulty: 1,
  generate(rng): Question {
    const digitCount = rng.pick(ELEVEN_DIGIT_COUNTS);
    const n = digitCount === 2 ? rng.int(10, 99) : rng.int(100, 999);
    const answer = n * 11;
    const { rawBlocks, blocks } = elevenBreakdown(n);
    const carryPositions = rawBlocks
      .map((block, i) => (i > 0 && i < rawBlocks.length - 1 && block >= 10 ? i : -1))
      .filter((i) => i !== -1);

    const explanation: Step[] = [
      { text: "Keep the outer digits fixed, and between them write the sum of each neighbouring pair." },
      { text: `Neighbour sums before carrying: ${rawBlocks.join(" | ")}.` },
    ];
    if (carryPositions.length > 0) {
      explanation.push({
        text: `${carryPositions.length > 1 ? "Some of these blocks are" : "One of these blocks is"} 10 or more, so carry the extra 1 into the block on its left.`,
      });
    }
    explanation.push({ text: `Read the blocks together.`, tex: `${n} \\times 11 = ${answer}` });

    return {
      id: `fast-multiplication-eleven-${n}`,
      prompt: `Multiply by 11 using the neighbour-sum trick: $${n} \\times 11$`,
      answer: String(answer),
      explanation,
    };
  },
};

// ---------------------------------------------------------------------------
// Topic
// ---------------------------------------------------------------------------

export const fastMultiplication: Topic = {
  slug: "fast-multiplication",
  title: "Fast Multiplication",
  blurb:
    "A toolkit for ×4 through ×125, the ×11 neighbour trick, Vedic Nikhilam and crosswise multiplication, and two instant two-digit patterns.",
  icon: "✖️",
  accent: "emerald",
  order: 30,
  status: "ready",
  prerequisites: ["fast-addition"],
  lessons: [multiplierToolkitLesson, elevenAndNikhilamLesson, crosswiseLesson, squaresAndPatternsLesson],
  practice: [fastMultiplicationNearBase, fastMultiplicationEleven],
};
