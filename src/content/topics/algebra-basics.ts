import type { Question, Rng, Topic } from "@/content/types";

// ---------------------------------------------------------------------------
// Local helpers (kept private to this file — no shared util dependency).
// ---------------------------------------------------------------------------

function gcd(a: number, b: number): number {
  a = Math.abs(a);
  b = Math.abs(b);
  while (b) {
    [a, b] = [b, a % b];
  }
  return a || 1;
}

/** Reduce num/den to lowest terms, keeping the sign on the numerator. */
function reduceFraction(num: number, den: number): { num: number; den: number } {
  if (den < 0) {
    num = -num;
    den = -den;
  }
  const g = gcd(num, den);
  return { num: num / g, den: den / g };
}

/** Format a reduced fraction (or bare integer) as an answer string. */
function fractionString(num: number, den: number): string {
  const { num: n, den: d } = reduceFraction(num, den);
  return d === 1 ? String(n) : `${n}/${d}`;
}

/** Render a coefficient-times-variable term, e.g. 1 -> "x", -1 -> "-x", 3 -> "3x". */
function term(coef: number, variable = "x"): string {
  if (coef === 1) return variable;
  if (coef === -1) return `-${variable}`;
  return `${coef}${variable}`;
}

/** Render " + n" or " - |n|" for appending a signed constant after a term. */
function signedConstSuffix(n: number): string {
  return n >= 0 ? ` + ${n}` : ` - ${Math.abs(n)}`;
}

// ---------------------------------------------------------------------------
// Lessons
// ---------------------------------------------------------------------------

const variablesAndExpressions = {
  slug: "variables-and-expressions",
  title: "Variables and Expressions",
  summary: "Terms, coefficients, like terms, the distributive law, and order of operations",
  minutes: 6,
  blocks: [
    {
      kind: "text" as const,
      content:
        "A variable is a letter standing in for a number you don't know yet, or one that changes — $x$, $y$, $n$. An expression combines variables, numbers, and operations, but unlike an equation it has no equals sign and nothing to solve: $3x + 5$ is an expression.",
    },
    {
      kind: "math" as const,
      tex: "3x + 5",
      caption: "an expression: a term $3x$ plus a constant term $5$",
    },
    {
      kind: "text" as const,
      content:
        "A term is a single chunk of a sum — a number, a variable, or a number multiplied by variables, like $3x$ or $-2xy$. The numeric factor in front of the variable is the coefficient; in $3x$, the coefficient is $3$. In $x$, the coefficient is understood to be $1$.",
    },
    {
      kind: "callout" as const,
      tone: "tip" as const,
      title: "Like terms",
      content:
        "Terms with the exact same variable part — $3x$ and $-7x$, but not $3x$ and $3x^2$ — are like terms. You combine them by adding their coefficients and keeping the variable part unchanged.",
    },
    {
      kind: "example" as const,
      prompt: "Simplify $3x + 5 - 2x + 1$.",
      solution: [
        { text: "Group the like terms: the $x$ terms and the plain numbers.", tex: "(3x - 2x) + (5 + 1)" },
        { text: "Combine each group.", tex: "x + 6" },
      ],
    },
    {
      kind: "text" as const,
      content:
        "The distributive law lets you multiply a single term across a sum or difference inside parentheses, which is how you expand brackets or, run in reverse, how you factor an expression.",
    },
    {
      kind: "math" as const,
      tex: "a(b + c) = ab + ac",
    },
    {
      kind: "steps" as const,
      title: "Expand $3(2x - 4)$",
      steps: [
        { text: "Multiply the 3 into each term inside the parentheses.", tex: "3(2x) - 3(4)" },
        { text: "Simplify each product.", tex: "6x - 12" },
      ],
    },
    {
      kind: "text" as const,
      content:
        "When an expression mixes several operations, order of operations tells you what to do first: parentheses, then exponents, then multiplication and division left to right, then addition and subtraction left to right.",
    },
    {
      kind: "example" as const,
      prompt: "Evaluate $2 + 3 \\times (4 - 1)^2$.",
      solution: [
        { text: "Parentheses first.", tex: "2 + 3 \\times 3^2" },
        { text: "Exponents next.", tex: "2 + 3 \\times 9" },
        { text: "Multiplication before addition.", tex: "2 + 27 = 29" },
      ],
    },
  ],
};

const solvingLinearEquations = {
  slug: "solving-linear-equations",
  title: "Solving Linear Equations",
  summary: "Balance both sides, isolate the variable, and check your solution",
  minutes: 7,
  blocks: [
    {
      kind: "text" as const,
      content:
        "An equation is a balance: whatever is on the left equals whatever is on the right. Do the same thing — add, subtract, multiply, or divide by the same non-zero quantity — to both sides, and the balance holds while the equation gets simpler.",
    },
    {
      kind: "callout" as const,
      tone: "key" as const,
      title: "The golden rule",
      content:
        "Whatever operation you apply to one side of an equation, you must apply to the other side too, or the two sides stop being equal.",
    },
    {
      kind: "steps" as const,
      title: "Solve $2x + 3 = 11$",
      steps: [
        { text: "Subtract 3 from both sides.", tex: "2x = 8" },
        { text: "Divide both sides by 2.", tex: "x = 4" },
      ],
    },
    {
      kind: "text" as const,
      content:
        "To isolate the variable, undo the operations that were done to it, in reverse order: undo any addition or subtraction first, then undo multiplication or division.",
    },
    {
      kind: "example" as const,
      prompt: "Solve $-3x + 4 = 19$.",
      solution: [
        { text: "Subtract 4 from both sides.", tex: "-3x = 15" },
        { text: "Divide both sides by $-3$.", tex: "x = -5" },
      ],
    },
    {
      kind: "text" as const,
      content:
        "When the variable appears on both sides, first move all the variable terms to one side by adding or subtracting, then solve the simpler equation that remains exactly as before.",
    },
    {
      kind: "steps" as const,
      title: "Solve $5x - 2 = 2x + 7$",
      steps: [
        { text: "Subtract $2x$ from both sides to collect the $x$ terms on the left.", tex: "3x - 2 = 7" },
        { text: "Add 2 to both sides.", tex: "3x = 9" },
        { text: "Divide both sides by 3.", tex: "x = 3" },
      ],
    },
    {
      kind: "callout" as const,
      tone: "warn" as const,
      title: "Watch the coefficient",
      content:
        "If collecting the variable terms leaves a coefficient of $0$ on $x$, the equation is not linear in $x$ anymore — it either holds for every $x$ (an identity) or for no $x$ at all (a contradiction), and there is no single numeric solution.",
    },
    {
      kind: "text" as const,
      content:
        "Always check a solution by substituting it back into the original equation — not a simplified version of it. If both sides come out equal, you have solved it correctly.",
    },
    {
      kind: "example" as const,
      prompt: "Check that $x = 3$ solves $5x - 2 = 2x + 7$.",
      solution: [
        { text: "Substitute $x = 3$ into the left side.", tex: "5(3) - 2 = 13" },
        { text: "Substitute $x = 3$ into the right side.", tex: "2(3) + 7 = 13" },
        { text: "Both sides equal 13, so the solution checks out." },
      ],
    },
  ],
};

const linesAndSlope = {
  slug: "lines-and-slope",
  title: "Lines and Slope",
  summary: "Rise over run, y = mx + c, finding an equation from two points, and parallel vs perpendicular lines",
  minutes: 7,
  blocks: [
    {
      kind: "text" as const,
      content:
        "Slope measures how steep a line is: how much it rises (or falls) for every step it runs sideways. Between two points, it is the change in $y$ divided by the change in $x$.",
    },
    {
      kind: "math" as const,
      tex: "m = \\frac{y_2 - y_1}{x_2 - x_1}",
    },
    {
      kind: "example" as const,
      prompt: "Find the slope through $(1, 2)$ and $(4, 11)$.",
      solution: [
        { text: "Take the difference in $y$ over the difference in $x$.", tex: "m = \\frac{11 - 2}{4 - 1} = \\frac{9}{3}" },
        { text: "Simplify.", tex: "m = 3" },
      ],
    },
    {
      kind: "callout" as const,
      tone: "tip" as const,
      title: "Reading the sign",
      content:
        "Positive slope rises left to right, negative slope falls, a slope of zero is a flat horizontal line, and a vertical line has undefined slope because the run is zero.",
    },
    {
      kind: "text" as const,
      content:
        "Any non-vertical line can be written in slope-intercept form $y = mx + c$, where $m$ is the slope and $c$ is the $y$-intercept — the value of $y$ where the line crosses the $y$-axis, at $x = 0$.",
    },
    {
      kind: "steps" as const,
      title: "Find the equation of the line through $(1, 2)$ with slope $3$",
      steps: [
        { text: "Start from slope-intercept form with the known slope.", tex: "y = 3x + c" },
        { text: "Substitute the known point to solve for $c$.", tex: "2 = 3(1) + c \\Rightarrow c = -1" },
        { text: "Write the full equation.", tex: "y = 3x - 1" },
      ],
    },
    {
      kind: "text" as const,
      content:
        "Given two points and no slope, compute the slope first from the rise-over-run formula, then substitute either point into $y = mx + c$ to solve for $c$ exactly as above.",
    },
    {
      kind: "example" as const,
      prompt: "Find the equation of the line through $(2, 1)$ and $(5, 10)$.",
      solution: [
        { text: "Compute the slope.", tex: "m = \\frac{10 - 1}{5 - 2} = \\frac{9}{3} = 3" },
        { text: "Substitute one point, say $(2, 1)$, to find $c$.", tex: "1 = 3(2) + c \\Rightarrow c = -5" },
        { text: "Write the equation.", tex: "y = 3x - 5" },
      ],
    },
    {
      kind: "text" as const,
      content:
        "Parallel lines never meet because they climb at exactly the same rate: their slopes are equal. Perpendicular lines meet at a right angle, and their slopes are negative reciprocals of each other.",
    },
    {
      kind: "callout" as const,
      tone: "key" as const,
      title: "Perpendicular check",
      content:
        "Two lines with slopes $m_1$ and $m_2$ are perpendicular exactly when $m_1 \\times m_2 = -1$ — flip the fraction and flip the sign.",
    },
  ],
};

// ---------------------------------------------------------------------------
// Practice: algebra-solve-linear
// ---------------------------------------------------------------------------

function generateSolveLinear(rng: Rng): Question {
  const form = rng.pick(["A", "B"] as const);
  const r = rng.int(-12, 12);
  const b = rng.int(-20, 20);
  const a = rng.nonZeroInt(-9, 9);

  if (form === "A") {
    // a*x + b = c, constructed so that x = r.
    const c = a * r + b;
    const eq = `${term(a)}${signedConstSuffix(b)} = ${c}`;
    const rhsAfterSubtract = c - b;

    return {
      id: `linear-A-${a}-${b}-${c}`,
      prompt: `Solve for $x$: $${eq}$`,
      answer: String(r),
      explanation: [
        {
          text: "Isolate the x-term by moving the constant to the right-hand side.",
          tex: `${term(a)} = ${rhsAfterSubtract}`,
        },
        {
          text: `Divide both sides by the coefficient of x, ${a}.`,
          tex: `x = \\frac{${rhsAfterSubtract}}{${a}} = ${r}`,
        },
        {
          text: `Check: substitute x = ${r} back into the original equation.`,
          tex: `${a}(${r})${signedConstSuffix(b)} = ${c}`,
        },
      ],
    };
  }

  // Form B: a*x + b = c*x + d, constructed so that x = r, with a != c.
  let c = rng.nonZeroInt(-9, 9);
  while (c === a) {
    c = rng.nonZeroInt(-9, 9);
  }
  const d = (a - c) * r + b;
  const eq = `${term(a)}${signedConstSuffix(b)} = ${term(c)}${signedConstSuffix(d)}`;
  const collectedCoef = a - c;
  const rhsAfterCollecting = d - b;

  return {
    id: `linear-B-${a}-${b}-${c}-${d}`,
    prompt: `Solve for $x$: $${eq}$`,
    answer: String(r),
    explanation: [
      {
        text: `Subtract ${term(c)} from both sides to collect the x terms on the left.`,
        tex: `${term(collectedCoef)}${signedConstSuffix(b)} = ${d}`,
      },
      {
        text: "Move the constant to the right-hand side.",
        tex: `${term(collectedCoef)} = ${rhsAfterCollecting}`,
      },
      {
        text: `Divide both sides by ${collectedCoef}.`,
        tex: `x = ${r}`,
      },
    ],
  };
}

// ---------------------------------------------------------------------------
// Practice: algebra-slope
// ---------------------------------------------------------------------------

function generateSlope(rng: Rng): Question {
  let dx = 0;
  let dy = 0;
  let x1 = 0;
  let y1 = 0;
  let slope = "";
  let inverted = "";
  let signFlipped = "";
  let diffNotDivided = "";

  let attempts = 0;
  do {
    dx = rng.nonZeroInt(-6, 6);
    dy = rng.nonZeroInt(-6, 6);
    x1 = rng.int(-8, 8);
    y1 = rng.int(-8, 8);

    slope = fractionString(dy, dx);
    inverted = fractionString(dx, dy);
    signFlipped = fractionString(-dy, dx);
    diffNotDivided = String(dy - dx);

    attempts += 1;
  } while (attempts < 30 && new Set([slope, inverted, signFlipped, diffNotDivided]).size < 4);

  const x2 = x1 + dx;
  const y2 = y1 + dy;
  const choices = rng.shuffle([slope, inverted, signFlipped, diffNotDivided]);

  return {
    id: `slope-${x1}-${y1}-${x2}-${y2}`,
    prompt: `Find the slope of the line through $(${x1}, ${y1})$ and $(${x2}, ${y2})$.`,
    choices,
    answer: slope,
    explanation: [
      { text: "Take the change in y (rise) over the change in x (run).", tex: `m = \\frac{${y2} - (${y1})}{${x2} - (${x1})} = \\frac{${dy}}{${dx}}` },
      { text: "Simplify the fraction to lowest terms.", tex: `m = ${slope}` },
    ],
  };
}

// ---------------------------------------------------------------------------
// Topic
// ---------------------------------------------------------------------------

export const algebraBasics: Topic = {
  slug: "algebra-basics",
  title: "Algebra Basics",
  blurb: "Expressions, linear equations, and the geometry of straight lines",
  icon: "🧮",
  accent: "violet",
  order: 20,
  status: "ready",
  prerequisites: ["fractions"],
  lessons: [variablesAndExpressions, solvingLinearEquations, linesAndSlope],
  practice: [
    {
      id: "algebra-solve-linear",
      title: "Solve Linear Equations",
      difficulty: 2,
      generate: generateSolveLinear,
    },
    {
      id: "algebra-slope",
      title: "Find the Slope",
      difficulty: 2,
      generate: generateSlope,
    },
  ],
};
