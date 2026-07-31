import type { PracticeSet, Question, Rng, Topic } from "@/content/types";

// ---------------------------------------------------------------------------
// Lessons
// ---------------------------------------------------------------------------

const triangleBasicsLesson = {
  slug: "triangle-basics",
  title: "Classification & the Three Guarantees",
  summary:
    "Triangles classified by side and angle, plus the angle sum, exterior angle, and triangle inequality rules every triangle obeys.",
  minutes: 6,
  blocks: [
    {
      kind: "text" as const,
      content:
        "A triangle is the simplest closed shape, and the one every other polygon is built from. Three sides, three angles, and a surprising number of guarantees.",
    },
    {
      kind: "table" as const,
      headers: ["Type", "Description"],
      rows: [
        ["Equilateral", "3 equal sides, all angles $60°$"],
        ["Isosceles", "2 equal sides, 2 equal angles"],
        ["Scalene", "no equal sides, no equal angles"],
        ["Acute", "all angles less than $90°$"],
        ["Right", "one angle equal to $90°$"],
        ["Obtuse", "one angle greater than $90°$"],
      ],
      caption:
        "The first three classify by sides, the last three by angles — every triangle gets exactly one label from each list, e.g. an isosceles right triangle.",
    },
    {
      kind: "callout" as const,
      tone: "tip" as const,
      title: "Equilateral is always acute",
      content: "An equilateral triangle's angles are always $60°$ each, so it can never be right-angled or obtuse.",
    },
    {
      kind: "math" as const,
      tex: "A + B + C = 180°",
      caption: "Angle sum: the three interior angles of any triangle always total $180°$.",
    },
    {
      kind: "text" as const,
      content:
        "Extend one side of a triangle past a vertex, and the angle formed on the outside — the exterior angle — equals the sum of the two interior angles that aren't next to it. Since both of those interior angles are positive, the exterior angle is always bigger than either one alone.",
    },
    {
      kind: "math" as const,
      tex: "x = A + C",
      caption: "The exterior angle $x$ equals the sum of the two remote interior angles.",
    },
    {
      kind: "text" as const,
      content:
        "Triangle inequality: any two sides together must exceed the third, $a + b > c$. The longest side always faces the largest angle.",
    },
    {
      kind: "example" as const,
      prompt: "Can sides of length $3$, $4$ and $9$ form a triangle?",
      solution: [
        { text: "Check whether the two shorter sides together exceed the longest side.", tex: "3 + 4 = 7" },
        { text: "$7 < 9$, so the triangle inequality fails — these three sides cannot form a triangle." },
      ],
    },
  ],
};

const congruenceAndSimilarityLesson = {
  slug: "congruence-and-similarity",
  title: "Congruence & Similarity",
  summary:
    "The five congruence rules, why AAA and SSA don't count, and how similar triangles scale perimeter and area differently.",
  minutes: 6,
  blocks: [
    {
      kind: "text" as const,
      content:
        "Congruent triangles (symbol $\\cong$) are exactly the same shape and size — every side and every angle matches, which means equal area and equal perimeter too. You don't need to check all six parts, though: a handful of rules guarantee it.",
    },
    {
      kind: "table" as const,
      headers: ["Rule", "You need"],
      rows: [
        ["SSS", "all three sides equal"],
        ["SAS", "two sides and the angle between them"],
        ["ASA", "two angles and the side between them"],
        ["AAS", "two angles and any matching side"],
        ["RHS", "right angle, hypotenuse, and one other side"],
      ],
      caption: "Any one of these five is enough to prove two triangles congruent.",
    },
    {
      kind: "callout" as const,
      tone: "warn" as const,
      title: "AAA and SSA are not congruence rules",
      content:
        "AAA only proves the triangles are similar — same shape, possibly different size. SSA isn't a rule either: two genuinely different triangles can share the same two sides and non-included angle.",
    },
    {
      kind: "text" as const,
      content:
        "Similarity (symbol $\\sim$) means the same shape at a different size. It's proved by AA, by SSS with sides in proportion, or by SAS with two sides in proportion and the included angle equal.",
    },
    {
      kind: "math" as const,
      tex: "\\triangle ABC \\sim \\triangle PQR \\text{ with scale factor } k \\;\\Rightarrow\\; \\text{sides} \\to k, \\;\\; \\text{perimeter} \\to k, \\;\\; \\text{area} \\to k^2",
      caption: "Linear measurements scale by $k$; area, a two-dimensional quantity, scales by $k^2$.",
    },
    {
      kind: "example" as const,
      prompt: "Two similar triangles have corresponding sides in ratio $3:5$. Find the ratio of their areas.",
      solution: [
        { text: "Area scales by the square of the side ratio." },
        { text: "$3^2 : 5^2 = 9 : 25$", tex: "3^2 : 5^2 = 9 : 25" },
      ],
    },
    {
      kind: "callout" as const,
      tone: "key" as const,
      title: "Midpoint theorem",
      content:
        "The segment joining the midpoints of two sides of a triangle is parallel to the third side, and exactly half its length.",
    },
  ],
};

const pythagorasAndSpecialTrianglesLesson = {
  slug: "pythagoras-and-right-triangles",
  title: "Pythagoras & Special Right Triangles",
  summary:
    "The Pythagorean theorem, common triples to recognise instantly, and the fixed side ratios of 45-45-90 and 30-60-90 triangles.",
  minutes: 7,
  blocks: [
    {
      kind: "text" as const,
      content:
        "In a right triangle, the hypotenuse — the side opposite the right angle, and always the longest side — relates to the two legs by the Pythagorean theorem.",
    },
    {
      kind: "math" as const,
      tex: "a^2 + b^2 = c^2",
      caption: "$c$ is the hypotenuse.",
    },
    {
      kind: "example" as const,
      prompt: "Check that a triangle with sides $3$, $4$ and $5$ is right-angled.",
      solution: [
        { text: "Square the two shorter sides and add them.", tex: "3^2 + 4^2 = 9 + 16 = 25" },
        { text: "Compare to the longest side squared.", tex: "5^2 = 25" },
        { text: "They match, so the triangle is right-angled." },
      ],
    },
    {
      kind: "table" as const,
      headers: ["a", "b", "c"],
      rows: [
        ["3", "4", "5"],
        ["5", "12", "13"],
        ["8", "15", "17"],
        ["7", "24", "25"],
        ["9", "40", "41"],
        ["20", "21", "29"],
      ],
      caption:
        "Triples worth recognising instantly. Any multiple of a triple is also a triple — e.g. $6,8,10$ or $9,12,15$ or $10,24,26$.",
    },
    {
      kind: "callout" as const,
      tone: "tip" as const,
      title: "The converse also holds",
      content:
        "If $a^2 + b^2 = c^2$, the triangle must be right-angled — use the converse to prove a right angle from side lengths alone.",
    },
    {
      kind: "text" as const,
      content:
        "Two right triangles show up so often their side ratios are worth memorising outright: the 45-45-90 (an isosceles right triangle) and the 30-60-90. The side opposite the $30°$ angle is always half the hypotenuse. Handy approximations: $\\sqrt2 \\approx 1.414$, $\\sqrt3 \\approx 1.732$.",
    },
    {
      kind: "math" as const,
      tex: "45\\text{-}45\\text{-}90 : \\; 1 : 1 : \\sqrt2 \\qquad\\qquad 30\\text{-}60\\text{-}90 : \\; 1 : \\sqrt3 : 2",
    },
    {
      kind: "steps" as const,
      title: "Find the hypotenuse of a 45-45-90 triangle with legs of length $5$",
      steps: [
        { text: "The side ratio is $1 : 1 : \\sqrt2$, so the hypotenuse is $\\sqrt2$ times a leg." },
        { text: "Multiply.", tex: "\\text{hypotenuse} = 5\\sqrt2" },
      ],
    },
    {
      kind: "example" as const,
      prompt: "A 30-60-90 triangle has its shortest side equal to $4$. Find the hypotenuse and the side opposite $60°$.",
      solution: [
        { text: "The ratio is $1 : \\sqrt3 : 2$, with the shortest side matching the \"1\"." },
        { text: "Hypotenuse is twice the shortest side.", tex: "\\text{hypotenuse} = 2 \\times 4 = 8" },
        { text: "The side opposite $60°$ is $\\sqrt3$ times the shortest side.", tex: "\\text{opposite } 60° = 4\\sqrt3" },
      ],
    },
  ],
};

const centresAndAreaLesson = {
  slug: "centres-and-area",
  title: "Triangle Centres & Area Formulas",
  summary:
    "The four triangle centres — centroid, orthocentre, circumcentre, incentre — and which area formula fits the data you have.",
  minutes: 6,
  blocks: [
    {
      kind: "text" as const,
      content:
        "Every triangle has four classic centres, each built from a different construction, and each meeting at a single point no matter the triangle's shape.",
    },
    {
      kind: "table" as const,
      headers: ["Centre", "Constructed from", "What's special"],
      rows: [
        [
          "Centroid",
          "the three medians (each vertex to the midpoint of the opposite side)",
          "divides every median $2:1$, measured from the vertex",
        ],
        ["Orthocentre", "the three altitudes (perpendicular heights)", "—"],
        [
          "Circumcentre",
          "the perpendicular bisectors of the three sides",
          "centre of the circumcircle — the circle through all three vertices",
        ],
        ["Incentre", "the three angle bisectors", "centre of the incircle — the circle touching all three sides"],
      ],
      caption: "In an equilateral triangle, all four centres land on the same point.",
    },
    {
      kind: "steps" as const,
      title: "A median has length $12$. How far is the centroid from each end?",
      steps: [
        { text: "The centroid splits every median $2:1$ from the vertex." },
        { text: "Vertex to centroid is the larger share.", tex: "\\tfrac{2}{3} \\times 12 = 8" },
        { text: "Centroid to the midpoint is the smaller share.", tex: "\\tfrac{1}{3} \\times 12 = 4" },
      ],
    },
    {
      kind: "callout" as const,
      tone: "key" as const,
      title: "Equilateral triangles collapse all four centres",
      content: "In an equilateral triangle the centroid, orthocentre, circumcentre and incentre all coincide at one point.",
    },
    {
      kind: "text" as const,
      content: "Which area formula to use depends entirely on what data you already have.",
    },
    {
      kind: "table" as const,
      headers: ["You know", "Use", "Example"],
      rows: [
        ["Base and perpendicular height", "$A = \\tfrac12 bh$", "$b=10, h=6 \\to 30$"],
        [
          "All three sides",
          "$A = \\sqrt{s(s-a)(s-b)(s-c)}, \\; s = \\tfrac{a+b+c}{2}$",
          "$13,14,15 \\to 84$",
        ],
        ["Right-angled", "$A = \\tfrac12 \\times$ the two legs", "$3,4,5 \\to 6$"],
        ["Equilateral, side $a$", "$A = \\tfrac{\\sqrt3}{4}a^2$", "$a=6 \\to 9\\sqrt3 \\approx 15.59$"],
        ["Two sides and the included angle", "$A = \\tfrac12 ab\\sin C$", "$a=8, b=5, C=30° \\to 10$"],
      ],
      caption: "Pick the row that matches the data you were given.",
    },
    {
      kind: "example" as const,
      prompt: "Two sides of a triangle are $8$ and $5$, with an included angle of $30°$. Find the area.",
      solution: [
        { text: "Use the two-sides-and-included-angle formula.", tex: "A = \\tfrac12 ab \\sin C = \\tfrac12 \\times 8 \\times 5 \\times \\sin 30°" },
        { text: "$\\sin 30° = \\tfrac12$", tex: "A = 20 \\times \\tfrac12 = 10" },
      ],
    },
    {
      kind: "text" as const,
      content:
        "Same base, same height, same area — even if the triangles look nothing alike. Sliding the apex along a line parallel to the base never changes the area.",
    },
  ],
};

// ---------------------------------------------------------------------------
// Shared triples (kept local to this file — no shared util dependency).
// ---------------------------------------------------------------------------

const RIGHT_TRIANGLE_TRIPLES: readonly (readonly [number, number, number])[] = [
  [3, 4, 5],
  [6, 8, 10],
  [5, 12, 13],
  [8, 15, 17],
  [7, 24, 25],
  [9, 12, 15],
  [20, 21, 29],
  [12, 16, 20],
  [9, 40, 41],
];

// ---------------------------------------------------------------------------
// Practice: pythagoras
// ---------------------------------------------------------------------------

function generatePythagoras(rng: Rng): Question {
  const [a, b, c] = rng.pick(RIGHT_TRIANGLE_TRIPLES);
  const findHypotenuse = rng.pick([true, false] as const);

  if (findHypotenuse) {
    return {
      id: `pyth-hyp-${a}-${b}`,
      prompt: `A right triangle has legs $${a}$ and $${b}$. Find the length of the hypotenuse.`,
      answer: String(c),
      explanation: [
        { text: "Pythagoras: the sum of the squares of the legs equals the square of the hypotenuse.", tex: "a^2 + b^2 = c^2" },
        { text: `Add the squares of the legs.`, tex: `${a}^2 + ${b}^2 = ${a * a} + ${b * b} = ${a * a + b * b}` },
        { text: `Take the square root.`, tex: `c = \\sqrt{${a * a + b * b}} = ${c}` },
      ],
    };
  }

  const hideFirstLeg = rng.pick([true, false] as const);
  const known = hideFirstLeg ? b : a;
  const missing = hideFirstLeg ? a : b;
  return {
    id: `pyth-leg-${a}-${b}-${hideFirstLeg}`,
    prompt: `A right triangle has a hypotenuse of $${c}$ and one leg of $${known}$. Find the length of the other leg.`,
    answer: String(missing),
    explanation: [
      { text: "Pythagoras rearranged to solve for a leg.", tex: "a^2 = c^2 - b^2" },
      { text: `Subtract the known square from the hypotenuse squared.`, tex: `${c}^2 - ${known}^2 = ${c * c} - ${known * known} = ${c * c - known * known}` },
      { text: `Take the square root.`, tex: `\\sqrt{${c * c - known * known}} = ${missing}` },
    ],
  };
}

const pythagoras: PracticeSet = {
  id: "pythagoras",
  title: "Find the missing side",
  difficulty: 1,
  generate: generatePythagoras,
};

// ---------------------------------------------------------------------------
// Practice: special-right-triangles
// ---------------------------------------------------------------------------

function surdAnswer(coefficient: number, radicand: number): string {
  return coefficient === 1 ? `sqrt(${radicand})` : `${coefficient}sqrt(${radicand})`;
}

function surdAccepts(coefficient: number, radicand: number): string[] {
  const radicalUnicode = radicand === 2 ? "√2" : "√3";
  if (coefficient === 1) {
    return [radicalUnicode, `1${radicalUnicode}`, `1*sqrt(${radicand})`];
  }
  return [`${coefficient}${radicalUnicode}`, `${coefficient}*sqrt(${radicand})`, `${coefficient}*${radicalUnicode}`];
}

type SpecialTriangleVariant =
  | "45-leg-to-hyp"
  | "45-hyp-to-leg"
  | "30-60-90-short-to-hyp"
  | "30-60-90-hyp-to-short"
  | "30-60-90-short-to-mid"
  | "30-60-90-mid-to-short";

const SPECIAL_TRIANGLE_VARIANTS: SpecialTriangleVariant[] = [
  "45-leg-to-hyp",
  "45-hyp-to-leg",
  "30-60-90-short-to-hyp",
  "30-60-90-hyp-to-short",
  "30-60-90-short-to-mid",
  "30-60-90-mid-to-short",
];

function generateSpecialRightTriangle(rng: Rng): Question {
  const variant = rng.pick(SPECIAL_TRIANGLE_VARIANTS);
  const n = rng.int(2, 12);

  switch (variant) {
    case "45-leg-to-hyp": {
      const answer = surdAnswer(n, 2);
      return {
        id: `srt-45-leg-hyp-${n}`,
        prompt: `A 45-45-90 triangle has a leg of length $${n}$. Find the hypotenuse. Give an exact answer in the form "a" or "a*sqrt(b)", e.g. 5*sqrt(2).`,
        answer,
        accepts: surdAccepts(n, 2),
        explanation: [
          { text: "A 45-45-90 triangle has sides in ratio $1:1:\\sqrt2$." },
          { text: `The hypotenuse is $\\sqrt2$ times a leg.`, tex: `\\text{hyp} = ${n}\\sqrt2` },
        ],
      };
    }
    case "45-hyp-to-leg": {
      return {
        id: `srt-45-hyp-leg-${n}`,
        prompt: `A 45-45-90 triangle has a hypotenuse of length $${n}\\sqrt2$. Find the length of a leg.`,
        answer: String(n),
        explanation: [
          { text: "A 45-45-90 triangle has sides in ratio $1:1:\\sqrt2$." },
          { text: `Dividing the hypotenuse by $\\sqrt2$ gives back a leg.`, tex: `\\text{leg} = \\dfrac{${n}\\sqrt2}{\\sqrt2} = ${n}` },
        ],
      };
    }
    case "30-60-90-short-to-hyp": {
      const answer = 2 * n;
      return {
        id: `srt-306090-short-hyp-${n}`,
        prompt: `A 30-60-90 triangle has its shortest side (opposite $30°$) equal to $${n}$. Find the hypotenuse.`,
        answer: String(answer),
        explanation: [
          { text: "A 30-60-90 triangle has sides in ratio $1:\\sqrt3:2$." },
          { text: `The hypotenuse is twice the shortest side.`, tex: `\\text{hyp} = 2 \\times ${n} = ${answer}` },
        ],
      };
    }
    case "30-60-90-hyp-to-short": {
      const hyp = 2 * n;
      return {
        id: `srt-306090-hyp-short-${n}`,
        prompt: `A 30-60-90 triangle has a hypotenuse of length $${hyp}$. Find the length of the shortest side (opposite $30°$).`,
        answer: String(n),
        explanation: [
          { text: "A 30-60-90 triangle has sides in ratio $1:\\sqrt3:2$." },
          { text: `The shortest side is half the hypotenuse.`, tex: `\\text{short} = \\dfrac{${hyp}}{2} = ${n}` },
        ],
      };
    }
    case "30-60-90-short-to-mid": {
      const answer = surdAnswer(n, 3);
      return {
        id: `srt-306090-short-mid-${n}`,
        prompt: `A 30-60-90 triangle has its shortest side (opposite $30°$) equal to $${n}$. Find the side opposite $60°$. Give an exact answer in the form "a" or "a*sqrt(b)", e.g. 4*sqrt(3).`,
        answer,
        accepts: surdAccepts(n, 3),
        explanation: [
          { text: "A 30-60-90 triangle has sides in ratio $1:\\sqrt3:2$." },
          { text: `The side opposite $60°$ is $\\sqrt3$ times the shortest side.`, tex: `\\text{opposite } 60° = ${n}\\sqrt3` },
        ],
      };
    }
    case "30-60-90-mid-to-short": {
      return {
        id: `srt-306090-mid-short-${n}`,
        prompt: `A 30-60-90 triangle has the side opposite $60°$ equal to $${n}\\sqrt3$. Find the length of the shortest side (opposite $30°$).`,
        answer: String(n),
        explanation: [
          { text: "A 30-60-90 triangle has sides in ratio $1:\\sqrt3:2$." },
          { text: `Dividing by $\\sqrt3$ gives back the shortest side.`, tex: `\\text{short} = \\dfrac{${n}\\sqrt3}{\\sqrt3} = ${n}` },
        ],
      };
    }
    default: {
      const exhaustiveCheck: never = variant;
      throw new Error(`Unhandled variant: ${exhaustiveCheck}`);
    }
  }
}

const specialRightTriangles: PracticeSet = {
  id: "special-right-triangles",
  title: "Special right triangles",
  difficulty: 2,
  generate: generateSpecialRightTriangle,
};

// ---------------------------------------------------------------------------
// Topic
// ---------------------------------------------------------------------------

export const triangles: Topic = {
  slug: "triangles",
  title: "Triangles",
  blurb: "Classification, congruence and similarity, Pythagoras and special right triangles, and the four triangle centres.",
  icon: "🔺",
  accent: "amber",
  order: 130,
  status: "ready",
  prerequisites: ["mensuration"],
  lessons: [triangleBasicsLesson, congruenceAndSimilarityLesson, pythagorasAndSpecialTrianglesLesson, centresAndAreaLesson],
  practice: [pythagoras, specialRightTriangles],
};
