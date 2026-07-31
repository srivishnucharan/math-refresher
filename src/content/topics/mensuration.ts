import type { PracticeSet, Question, Rng, Topic } from "@/content/types";

// ---------------------------------------------------------------------------
// Lessons
// ---------------------------------------------------------------------------

const perimeterAndAreaBasicsLesson = {
  slug: "perimeter-and-area-basics",
  title: "Perimeter vs Area: Squares & Rectangles",
  summary:
    "Perimeter is the boundary length and area is the enclosed space — the two simplest shapes show why the units differ.",
  minutes: 5,
  blocks: [
    {
      kind: "text" as const,
      content:
        "Perimeter is the fence around a field; area is the grass inside it. One is measured in plain units (cm, m), the other in units squared ($\\text{cm}^2$, $\\text{m}^2$) — and that distinction alone tells you which formula you need.",
    },
    {
      kind: "text" as const,
      content:
        "A square has all four sides equal and all angles $90°$. Every square is also a rectangle, and also a rhombus.",
    },
    {
      kind: "math" as const,
      tex: "P = 4a, \\qquad A = a^2, \\qquad d = a\\sqrt{2}",
      caption: "Square formulas in terms of the side $a$: perimeter, area, and diagonal.",
    },
    {
      kind: "steps" as const,
      title: "Find the perimeter, area and diagonal of a square with side $9$ cm",
      steps: [
        { text: "Perimeter: multiply the side by 4.", tex: "P = 4a = 4 \\times 9 = 36 \\text{ cm}" },
        { text: "Area: square the side.", tex: "A = a^2 = 9^2 = 81 \\text{ cm}^2" },
        { text: "Diagonal: multiply the side by $\\sqrt2$.", tex: "d = a\\sqrt{2} = 9\\sqrt{2} \\approx 12.73 \\text{ cm}" },
      ],
    },
    {
      kind: "text" as const,
      content:
        "A rectangle has opposite sides equal and all angles $90°$. With length $l$ and width $b$, the diagonal follows from Pythagoras on the two sides.",
    },
    {
      kind: "math" as const,
      tex: "P = 2(l+b), \\qquad A = l \\times b, \\qquad d = \\sqrt{l^2+b^2}",
      caption: "Rectangle formulas: perimeter, area, and diagonal.",
    },
    {
      kind: "example" as const,
      prompt: "A rectangular field is $12$ m long and $5$ m wide. Find its perimeter, area and diagonal.",
      solution: [
        { text: "Perimeter: twice the sum of length and width.", tex: "P = 2(l+b) = 2(12+5) = 34 \\text{ m}" },
        { text: "Area: length times width.", tex: "A = l \\times b = 12 \\times 5 = 60 \\text{ m}^2" },
        { text: "Diagonal: Pythagoras on the two sides.", tex: "d = \\sqrt{l^2+b^2} = \\sqrt{144+25} = \\sqrt{169} = 13 \\text{ m}" },
      ],
    },
    {
      kind: "callout" as const,
      tone: "tip" as const,
      title: "Same perimeter is not same area",
      content:
        "A $12 \\times 5$ rectangle and a $15 \\times 2$ rectangle both have perimeter $34$, but their areas are $60$ and $30$ — perimeter alone never tells you the area.",
    },
  ],
};

const triangleAndCircleAreaLesson = {
  slug: "triangle-and-circle-area",
  title: "Triangle & Circle Area",
  summary:
    "Triangle area depends on what you're given — base and height, or all three sides — and circles bring π into the picture.",
  minutes: 7,
  blocks: [
    {
      kind: "math" as const,
      tex: "P = a+b+c, \\qquad A = \\tfrac{1}{2}\\,b\\,h",
      caption:
        "For any triangle: perimeter is the sum of the three sides; area is half the base times the perpendicular height.",
    },
    {
      kind: "callout" as const,
      tone: "warn" as const,
      title: "Height means perpendicular height",
      content:
        "$h$ must be perpendicular to the base — it is not automatically one of the triangle's other sides, unless the triangle happens to be right-angled.",
    },
    {
      kind: "text" as const,
      content:
        "When you only know the three side lengths, Heron's formula finds the area without ever finding the height.",
    },
    {
      kind: "math" as const,
      tex: "s = \\dfrac{a+b+c}{2}, \\qquad A = \\sqrt{s(s-a)(s-b)(s-c)}",
      caption: "$s$ is the semi-perimeter — half the perimeter.",
    },
    {
      kind: "example" as const,
      prompt: "Find the area of a triangle with sides $13$, $14$ and $15$ using Heron's formula.",
      solution: [
        { text: "Find the semi-perimeter.", tex: "s = \\dfrac{13+14+15}{2} = 21" },
        { text: "Substitute into Heron's formula.", tex: "A = \\sqrt{21 \\times 8 \\times 7 \\times 6} = \\sqrt{7056}" },
        { text: "Take the square root.", tex: "A = 84 \\text{ cm}^2" },
      ],
    },
    {
      kind: "steps" as const,
      title: "Area of an equilateral triangle with side $6$",
      steps: [
        {
          text: "An equilateral triangle's area and height both come from its side alone.",
          tex: "A = \\dfrac{\\sqrt3}{4}a^2, \\qquad h = \\dfrac{\\sqrt3}{2}a",
        },
        { text: "Substitute $a=6$.", tex: "A = \\dfrac{\\sqrt3}{4}(6)^2 = 9\\sqrt3 \\approx 15.59" },
      ],
    },
    {
      kind: "math" as const,
      tex: "C = 2\\pi r = \\pi d, \\qquad A = \\pi r^2",
      caption:
        "Circumference and area come from the radius $r$ (or diameter $d = 2r$). Use $\\pi \\approx \\dfrac{22}{7}$ when the radius is a multiple of $7$; otherwise $3.14$ is cleaner.",
    },
    {
      kind: "example" as const,
      prompt: "A circle has radius $7$ cm. Find its circumference and area (use $\\pi = \\dfrac{22}{7}$).",
      solution: [
        { text: "Circumference.", tex: "C = 2 \\times \\dfrac{22}{7} \\times 7 = 44 \\text{ cm}" },
        { text: "Area.", tex: "A = \\dfrac{22}{7} \\times 7^2 = 154 \\text{ cm}^2" },
      ],
    },
    {
      kind: "text" as const,
      content:
        "A semicircle is half a circle: $A = \\tfrac{1}{2}\\pi r^2$ and $P = \\pi r + 2r$ (the curved arc plus the straight diameter). A sector is a pie-slice cut at angle $\\theta°$: $A = \\dfrac{\\theta}{360}\\times \\pi r^2$, with arc length $\\dfrac{\\theta}{360}\\times 2\\pi r$.",
    },
  ],
};

const formulaReferenceAndScalingLesson = {
  slug: "formula-reference-and-scaling",
  title: "Formula Reference, Units & Scaling",
  summary: "A quick-lookup table of area and perimeter formulas, how area units convert, and how scaling changes area.",
  minutes: 5,
  blocks: [
    {
      kind: "text" as const,
      content:
        "Once you know what data you have — one side, a base and height, all three sides, or a radius — the shape tells you which formula to reach for. This table collects every formula from this topic in one place.",
    },
    {
      kind: "table" as const,
      headers: ["Shape", "Area", "Perimeter / Circumference"],
      rows: [
        ["Square", "$a^2$", "$4a$"],
        ["Rectangle", "$l \\times b$", "$2(l+b)$"],
        ["Triangle (base & height)", "$\\tfrac12 bh$", "$a+b+c$"],
        ["Right triangle", "$\\tfrac12 \\times$ leg $\\times$ leg", "$a+b+\\text{hyp}$"],
        ["Equilateral triangle (side $a$)", "$\\tfrac{\\sqrt3}{4}a^2$", "$3a$"],
        ["Parallelogram", "$b \\times h$", "$2(a+b)$"],
        ["Rhombus", "$\\tfrac12 d_1 d_2$", "$4a$"],
        ["Trapezium", "$\\tfrac12 (a+b) \\times h$", "sum of the 4 sides"],
        ["Circle", "$\\pi r^2$", "$2\\pi r$"],
        ["Semicircle", "$\\tfrac12 \\pi r^2$", "$\\pi r + 2r$"],
        ["Sector ($\\theta°$)", "$\\tfrac{\\theta}{360}\\times \\pi r^2$", "arc $=\\tfrac{\\theta}{360}\\times 2\\pi r$"],
        ["Ring (annulus)", "$\\pi(R^2-r^2)$", "$2\\pi(R+r)$"],
      ],
      caption: "Every area/perimeter formula from this topic, side by side.",
    },
    {
      kind: "text" as const,
      content:
        "Composite shapes: cut them into rectangles, triangles and part-circles, then add the pieces — or take a bite out of a bigger shape and subtract it.",
    },
    {
      kind: "table" as const,
      headers: ["Length", "Area"],
      rows: [
        ["$1$ m $= 100$ cm", "$1$ m$^2 = 10\\,000$ cm$^2$"],
        ["$1$ km $= 1000$ m", "$1$ km$^2 = 1\\,000\\,000$ m$^2$"],
        ["—", "$1$ hectare $= 10\\,000$ m$^2$"],
      ],
      caption: "Squaring the shape squares the unit conversion too.",
    },
    {
      kind: "callout" as const,
      tone: "warn" as const,
      title: "Units — where marks vanish",
      content:
        "Perimeter is measured in cm, m, km; area in cm$^2$, m$^2$, km$^2$ — an answer without a squared unit for area is an incomplete answer. Always convert every length to the same unit before applying a formula; never multiply centimetres by metres.",
    },
    {
      kind: "callout" as const,
      tone: "key" as const,
      title: "Scaling a shape",
      content:
        "Scale every side of a shape by a factor $k$ and the perimeter scales by $k$ too, but the area scales by $k^2$ — double every length ($k=2$) and area goes up four times, not two.",
    },
    {
      kind: "example" as const,
      prompt:
        "A flowerbed has perimeter $20$ m and area $24$ m$^2$. Every side is scaled up by a factor of $3$. Find the new perimeter and area.",
      solution: [
        { text: "Perimeter scales by the same factor $k$.", tex: "P' = 3 \\times 20 = 60 \\text{ m}" },
        { text: "Area scales by $k^2$.", tex: "A' = 3^2 \\times 24 = 9 \\times 24 = 216 \\text{ m}^2" },
      ],
    },
  ],
};

// ---------------------------------------------------------------------------
// Practice: area-formula
// ---------------------------------------------------------------------------

interface AreaFormulaCase {
  id: string;
  prompt: string;
  answer: string;
  choices: string[];
  explanation: { text: string; tex?: string }[];
}

const AREA_FORMULA_CASES: AreaFormulaCase[] = [
  {
    id: "rectangle-8-5",
    prompt: "A rectangle has length $8$ and width $5$. Find its area.",
    answer: "40",
    choices: ["40", "26", "13", "20"],
    explanation: [
      { text: "Area of a rectangle is length times width." },
      { text: "$8 \\times 5 = 40$", tex: "A = 8 \\times 5 = 40" },
    ],
  },
  {
    id: "square-7",
    prompt: "A square has side $7$. Find its area.",
    answer: "49",
    choices: ["49", "28", "14", "98"],
    explanation: [
      { text: "Area of a square is the side squared." },
      { text: "$7^2 = 49$", tex: "A = 7^2 = 49" },
    ],
  },
  {
    id: "right-triangle-8-15-17",
    prompt: "A right triangle has legs $8$ and $15$ (hypotenuse $17$). Find its area.",
    answer: "60",
    choices: ["60", "40", "120", "127.5"],
    explanation: [
      { text: "A right triangle's two legs meet at 90°, so they're the base and height." },
      { text: "$A = \\tfrac12 \\times 8 \\times 15 = 60$", tex: "A = \\tfrac{1}{2} \\times 8 \\times 15 = 60" },
    ],
  },
  {
    id: "parallelogram-10-6-8",
    prompt: "A parallelogram has base $10$, perpendicular height $6$, and a slanted side of length $8$. Find its area.",
    answer: "60",
    choices: ["60", "36", "80", "30"],
    explanation: [
      { text: "Parallelogram area uses the base times the perpendicular height — not the slanted side." },
      { text: "$A = 10 \\times 6 = 60$", tex: "A = 10 \\times 6 = 60" },
    ],
  },
  {
    id: "trapezium-8-12-5-6",
    prompt:
      "A trapezium has parallel sides $8$ and $12$, perpendicular height $5$, and slanted legs of length $6$. Find its area.",
    answer: "50",
    choices: ["50", "32", "100", "60"],
    explanation: [
      { text: "Trapezium area: half the sum of the parallel sides, times the perpendicular height." },
      { text: "$A = \\tfrac12(8+12) \\times 5 = 50$", tex: "A = \\tfrac{1}{2}(8+12) \\times 5 = 50" },
    ],
  },
  {
    id: "circle-r7",
    prompt: "A circle has radius $7$ cm. Find its area (use $\\pi = \\tfrac{22}{7}$).",
    answer: "154",
    choices: ["154", "44", "22", "616"],
    explanation: [
      { text: "Area of a circle is $\\pi$ times the radius squared." },
      { text: "$A = \\tfrac{22}{7} \\times 7^2 = 154$", tex: "A = \\dfrac{22}{7} \\times 7^2 = 154" },
    ],
  },
  {
    id: "semicircle-r14",
    prompt: "A semicircle has radius $14$ cm. Find its area (use $\\pi = \\tfrac{22}{7}$).",
    answer: "308",
    choices: ["308", "72", "616", "1232"],
    explanation: [
      { text: "A semicircle's area is half of the full circle's area." },
      { text: "$A = \\tfrac12 \\times \\tfrac{22}{7} \\times 14^2 = 308$", tex: "A = \\tfrac{1}{2} \\times \\dfrac{22}{7} \\times 14^2 = 308" },
    ],
  },
  {
    id: "sector-r21-60",
    prompt: "A sector of a circle with radius $21$ cm has an angle of $60°$. Find its area (use $\\pi = \\tfrac{22}{7}$).",
    answer: "231",
    choices: ["231", "1386", "22", "924"],
    explanation: [
      { text: "A sector's area is the same fraction of the full circle's area as its angle is of $360°$." },
      { text: "$A = \\tfrac{60}{360} \\times \\tfrac{22}{7} \\times 21^2 = 231$", tex: "A = \\dfrac{60}{360} \\times \\dfrac{22}{7} \\times 21^2 = 231" },
    ],
  },
];

const areaFormula: PracticeSet = {
  id: "area-formula",
  title: "Pick the area formula",
  difficulty: 1,
  generate(rng): Question {
    const formulaCase = rng.pick(AREA_FORMULA_CASES);
    return {
      id: `area-formula-${formulaCase.id}`,
      prompt: formulaCase.prompt,
      choices: rng.shuffle(formulaCase.choices),
      answer: formulaCase.answer,
      explanation: formulaCase.explanation,
    };
  },
};

// ---------------------------------------------------------------------------
// Practice: perimeter-and-area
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

function formatPiTerm(coefficient: number): string {
  return coefficient === 1 ? "pi" : `${coefficient}pi`;
}

function piAccepts(coefficient: number): string[] {
  if (coefficient === 1) return ["π", "1*pi", "1*π"];
  return [`${coefficient}π`, `${coefficient}*pi`, `${coefficient}*π`];
}

function generatePerimeterAndArea(rng: Rng): Question {
  const shape = rng.pick(["rectangle", "triangle", "circle"] as const);
  const measure = rng.pick(["area", "perimeter"] as const);

  if (shape === "rectangle") {
    const l = rng.int(4, 20);
    const b = rng.int(4, 20);
    if (measure === "area") {
      const answer = l * b;
      return {
        id: `pa-rect-area-${l}-${b}`,
        prompt: `A rectangle has length $${l}$ and width $${b}$ (same units). Find its area.`,
        answer: String(answer),
        explanation: [
          { text: "Area of a rectangle is length times width." },
          { text: `$${l} \\times ${b} = ${answer}$`, tex: `${l} \\times ${b} = ${answer}` },
        ],
      };
    }
    const answer = 2 * (l + b);
    return {
      id: `pa-rect-perim-${l}-${b}`,
      prompt: `A rectangle has length $${l}$ and width $${b}$ (same units). Find its perimeter.`,
      answer: String(answer),
      explanation: [
        { text: "Perimeter of a rectangle is twice the sum of length and width." },
        { text: `$2(${l} + ${b}) = ${answer}$`, tex: `2(${l} + ${b}) = ${answer}` },
      ],
    };
  }

  if (shape === "triangle") {
    const [a, b, c] = rng.pick(RIGHT_TRIANGLE_TRIPLES);
    if (measure === "area") {
      const answer = (a * b) / 2;
      return {
        id: `pa-tri-area-${a}-${b}-${c}`,
        prompt: `A right triangle has legs $${a}$ and $${b}$. Find its area.`,
        answer: String(answer),
        explanation: [
          { text: "A right triangle's two legs meet at 90°, so they work directly as base and height." },
          { text: `$A = \\tfrac12 \\times ${a} \\times ${b} = ${answer}$`, tex: `A = \\tfrac{1}{2} \\times ${a} \\times ${b} = ${answer}` },
        ],
      };
    }
    const answer = a + b + c;
    return {
      id: `pa-tri-perim-${a}-${b}-${c}`,
      prompt: `A right triangle has legs $${a}$ and $${b}$, and hypotenuse $${c}$. Find its perimeter.`,
      answer: String(answer),
      explanation: [
        { text: "Perimeter is the sum of all three sides." },
        { text: `$${a} + ${b} + ${c} = ${answer}$`, tex: `${a} + ${b} + ${c} = ${answer}` },
      ],
    };
  }

  // circle
  const r = rng.int(2, 15);
  if (measure === "area") {
    const coefficient = r * r;
    const answer = formatPiTerm(coefficient);
    return {
      id: `pa-circ-area-${r}`,
      prompt: `A circle has radius $${r}$. Find its area in terms of $\\pi$.`,
      answer,
      accepts: piAccepts(coefficient),
      explanation: [
        { text: "Area of a circle is π times the radius squared." },
        { text: `$A = \\pi \\times ${r}^2 = ${coefficient}\\pi$`, tex: `A = \\pi \\times ${r}^2 = ${coefficient}\\pi` },
      ],
    };
  }
  const coefficient = 2 * r;
  const answer = formatPiTerm(coefficient);
  return {
    id: `pa-circ-perim-${r}`,
    prompt: `A circle has radius $${r}$. Find its circumference in terms of $\\pi$.`,
    answer,
    accepts: piAccepts(coefficient),
    explanation: [
      { text: "Circumference is 2π times the radius." },
      { text: `$C = 2\\pi \\times ${r} = ${coefficient}\\pi$`, tex: `C = 2\\pi \\times ${r} = ${coefficient}\\pi` },
    ],
  };
}

const perimeterAndArea: PracticeSet = {
  id: "perimeter-and-area",
  title: "Compute perimeter or area",
  difficulty: 2,
  generate: generatePerimeterAndArea,
};

// ---------------------------------------------------------------------------
// Topic
// ---------------------------------------------------------------------------

export const mensuration: Topic = {
  slug: "mensuration",
  title: "Mensuration — Area & Perimeter",
  blurb: "Perimeter and area formulas for every common shape, unit conversion, and how scaling changes area.",
  icon: "📏",
  accent: "emerald",
  order: 120,
  status: "ready",
  prerequisites: ["squares-and-roots"],
  lessons: [perimeterAndAreaBasicsLesson, triangleAndCircleAreaLesson, formulaReferenceAndScalingLesson],
  practice: [areaFormula, perimeterAndArea],
};
