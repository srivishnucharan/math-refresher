import type { PracticeSet, Question, Step, Topic } from "@/content/types";

// ---------------------------------------------------------------------------
// Lessons
// ---------------------------------------------------------------------------

const howTheSetsNestLesson = {
  slug: "how-the-sets-nest",
  title: "How the Number Sets Nest",
  summary: "Natural, whole, integer, rational, real and complex — each set is built by fixing something the previous one could not do.",
  minutes: 6,
  blocks: [
    {
      kind: "text" as const,
      content:
        "Natural, whole, integer, rational, irrational, real, complex — each number set is built by fixing something the previous one could not do.",
    },
    {
      kind: "math" as const,
      tex: "\\mathbb{N} \\subset W \\subset \\mathbb{Z} \\subset \\mathbb{Q} \\subset \\mathbb{R} \\subset \\mathbb{C}",
      caption:
        "Every natural number is also whole, an integer, rational, real and complex. Irrationals sit inside $\\mathbb{R}$ but outside $\\mathbb{Q}$.",
    },
    {
      kind: "table" as const,
      headers: ["Set", "Members", "Added so you can…"],
      rows: [
        ["$\\mathbb{N}$ (Natural)", "$1, 2, 3, \\ldots$", "count things"],
        ["$W$ (Whole)", "$0, 1, 2, 3, \\ldots$", "record nothing — add zero"],
        ["$\\mathbb{Z}$ (Integer)", "$\\ldots, -2, -1, 0, 1, 2, \\ldots$", "subtract freely"],
        ["$\\mathbb{Q}$ (Rational)", "$p/q$, $q \\ne 0$", "divide freely"],
        ["$\\mathbb{R}$ (Real)", "$\\mathbb{Q}$ ∪ irrationals", "measure a diagonal — take roots that aren't whole"],
        ["$\\mathbb{C}$ (Complex)", "$a + bi$", "take the square root of a negative number"],
      ],
      caption: "Each extension exists to fix something the previous set could not do.",
    },
    {
      kind: "callout" as const,
      tone: "tip" as const,
      title: "Three names to remember",
      content: "$0$ is whole but not natural. $1$ is neither prime nor composite. $2$ is the only even prime.",
    },
    {
      kind: "example" as const,
      prompt: "Classify $-3$ using the nesting chain.",
      solution: [
        { text: "−3 is not natural (naturals start at 1) and not whole (whole numbers are ≥ 0)." },
        { text: "It is an integer, and every integer is also rational, real and complex.", tex: "-3 = \\dfrac{-3}{1}" },
        { text: "So the smallest set containing $-3$ is $\\mathbb{Z}$.", tex: "-3 \\in \\mathbb{Z}" },
      ],
    },
    {
      kind: "text" as const,
      content:
        "The next lesson looks at where rational numbers stop and irrational numbers take over — the boundary that sits right between $\\mathbb{Q}$ and $\\mathbb{R}$.",
    },
  ],
};

const rationalVsIrrationalLesson = {
  slug: "rational-vs-irrational",
  title: "Rational vs Irrational, and the Real Number Line",
  summary: "A rational number's decimal always terminates or repeats; if it does neither, it's irrational.",
  minutes: 6,
  blocks: [
    {
      kind: "text" as const,
      content:
        "A rational number can be written as $p/q$ with $p, q$ integers and $q \\ne 0$. Its decimal expansion always terminates or recurs.",
    },
    {
      kind: "table" as const,
      headers: ["Value", "Form", "Type"],
      rows: [
        ["$0.75$", "$3/4$", "terminating"],
        ["$0.333\\ldots$", "$1/3$", "recurring — $0.\\overline{3}$"],
        ["$0.181818\\ldots$", "$2/11$", "recurring — $0.\\overline{18}$"],
        ["$7$", "$7/1$", "an integer — integers are rational too"],
      ],
      caption: "All of these are rational — a terminating or a recurring decimal always is.",
    },
    {
      kind: "callout" as const,
      tone: "key" as const,
      title: "Terminating test",
      content:
        "In lowest terms, a fraction terminates only if its denominator is made purely of 2s and 5s. $7/40$ terminates (since $40 = 2^3 \\cdot 5$); $7/30$ does not, because 30 also has a factor of 3.",
    },
    {
      kind: "table" as const,
      headers: ["Value", "Decimal", "Why it's irrational"],
      rows: [
        ["$\\sqrt{2}$", "$1.41421356\\ldots$", "never repeats"],
        ["$\\pi$", "$3.14159265\\ldots$", "never repeats"],
        ["$e$", "$2.71828182\\ldots$", "never repeats"],
        ["$\\sqrt{3}, \\sqrt{5}, \\sqrt[3]{7}$", "non-terminating", "roots that aren't perfect powers"],
        ["$0.1010010001\\ldots$", "never ends, never repeats", "the gap between the 1s keeps growing"],
      ],
      caption: "Irrationals sit inside $\\mathbb{R}$ but never inside $\\mathbb{Q}$.",
    },
    {
      kind: "text" as const,
      content:
        "On the real number line, every point is exactly one real number — no gaps. Rationals and irrationals are interleaved: between any two rationals there is an irrational, and between any two irrationals there is a rational.",
    },
    {
      kind: "example" as const,
      prompt: "Place $-\\dfrac{3}{4}$, $\\sqrt{2}$ and $\\pi$ on the number line in order.",
      solution: [
        { text: "$-3/4 = -0.75$, which sits between $-1$ and $0$.", tex: "-\\dfrac{3}{4} = -0.75" },
        { text: "$\\sqrt{2} \\approx 1.414$, which sits between $1$ and $2$." },
        { text: "$\\pi \\approx 3.14159$, which sits between $3$ and $4$." },
        { text: "In increasing order:", tex: "-\\dfrac{3}{4} \\;<\\; \\sqrt{2} \\;<\\; \\pi" },
      ],
    },
    {
      kind: "callout" as const,
      tone: "warn" as const,
      title: "$\\sqrt{16}$ is not irrational",
      content:
        "Not every square root is irrational — $\\sqrt{16} = 4$ is a whole number, so it's Natural (and therefore Rational too). Always simplify a root before deciding whether it's irrational.",
    },
  ],
};

const complexNumbersAndPropertiesLesson = {
  slug: "complex-numbers-and-properties",
  title: "Complex Numbers and the Properties of Operations",
  summary: "$i = \\sqrt{-1}$ makes every square root solvable, and four familiar properties describe how addition and multiplication behave.",
  minutes: 7,
  blocks: [
    {
      kind: "text" as const,
      content:
        "The real numbers can't produce a square root of a negative number. Complex numbers fix this by defining $i = \\sqrt{-1}$, so $i^2 = -1$. A complex number is written $z = a + bi$, where $a$ is the real part and $b$ is the imaginary part.",
    },
    {
      kind: "math" as const,
      tex: "i = \\sqrt{-1}, \\qquad i^2 = -1",
      caption: "The defining property of the imaginary unit.",
    },
    {
      kind: "text" as const,
      content:
        "On the Argand diagram, the real part is plotted along the horizontal axis and the imaginary part along the vertical axis — the complex-number version of the $(x, y)$ plane.",
    },
    {
      kind: "steps" as const,
      title: "Powers of $i$ cycle every 4",
      steps: [
        { text: "$i^1 = i$" },
        { text: "$i^2 = -1$" },
        { text: "$i^3 = -i$" },
        { text: "$i^4 = 1$, and then the pattern repeats.", tex: "i^1=i,\\ i^2=-1,\\ i^3=-i,\\ i^4=1" },
      ],
    },
    {
      kind: "example" as const,
      prompt: "Evaluate $i^{50}$.",
      solution: [
        { text: "Split the exponent into a multiple of 4 plus a remainder.", tex: "50 = 48 + 2" },
        { text: "The multiple-of-4 part is always 1.", tex: "i^{48} = (i^4)^{12} = 1^{12} = 1" },
        { text: "Only the remainder term matters.", tex: "i^{50} = i^{48} \\cdot i^2 = 1 \\times (-1) = -1" },
      ],
    },
    {
      kind: "steps" as const,
      title: "Complex arithmetic",
      steps: [
        {
          text: "Add real parts with real parts, imaginary with imaginary.",
          tex: "(3+2i)+(1-5i) = (3+1) + (2-5)i = 4-3i",
        },
        {
          text: "Multiply like binomials, then simplify using $i^2 = -1$.",
          tex: "(3+2i)(1-5i) = 3 - 15i + 2i - 10i^2",
        },
        {
          text: "$-10i^2 = -10(-1) = 10$, so combine the real and imaginary parts.",
          tex: "(3+2i)(1-5i) = 13 - 13i",
        },
      ],
    },
    {
      kind: "table" as const,
      headers: ["Property", "Meaning", "Holds for $+$?", "Holds for $\\times$?"],
      rows: [
        [
          "Closure",
          "result stays in the set",
          "$\\mathbb{N}, W, \\mathbb{Z}, \\mathbb{Q}, \\mathbb{R}$ ✓ ($\\mathbb{N}$ fails for subtraction)",
          "$\\mathbb{N}, W, \\mathbb{Z}, \\mathbb{Q}, \\mathbb{R}$ ✓ ($\\mathbb{Z}$ fails for division)",
        ],
        ["Commutative", "$a*b=b*a$", "always ✓", "always ✓"],
        ["Associative", "$(a*b)*c=a*(b*c)$", "always ✓", "always ✓"],
        ["Identity", "leaves $a$ unchanged", "$0$", "$1$"],
        ["Inverse", "returns you to the identity", "$-a$ (needs $\\mathbb{Z}$)", "$1/a$, $a \\ne 0$ (needs $\\mathbb{Q}$)"],
        ["Distributive", "$a(b+c) = ab+ac$", "the bridge between the two operations", "the bridge between the two operations"],
      ],
      caption:
        "Subtraction and division are neither commutative nor associative: $7-3 \\ne 3-7$, and $(12 \\div 6) \\div 2 \\ne 12 \\div (6 \\div 2)$.",
    },
    {
      kind: "callout" as const,
      tone: "tip" as const,
      title: "Why this table matters",
      content:
        "Every algebra move you use — moving terms across an equals sign, factoring, expanding brackets — is really just one of these five properties in disguise.",
    },
  ],
};

// ---------------------------------------------------------------------------
// Practice: number-classification
// ---------------------------------------------------------------------------

interface ClassificationCase {
  id: string;
  expr: string;
  answer: "Natural" | "Integer" | "Rational" | "Irrational";
  explanation: Step[];
}

const CLASSIFICATION_CASES: ClassificationCase[] = [
  {
    id: "sqrt16",
    expr: "\\sqrt{16}",
    answer: "Natural",
    explanation: [
      { text: "Simplify first.", tex: "\\sqrt{16} = 4" },
      {
        text: "4 is a positive counting number, so it belongs to the Natural numbers — the smallest of the four sets, even though it's also an Integer and a Rational number.",
      },
    ],
  },
  {
    id: "sqrt25",
    expr: "\\sqrt{25}",
    answer: "Natural",
    explanation: [
      { text: "Simplify first.", tex: "\\sqrt{25} = 5" },
      { text: "5 is a positive counting number, so its smallest set is Natural." },
    ],
  },
  {
    id: "neg7",
    expr: "-7",
    answer: "Integer",
    explanation: [
      { text: "$-7$ is a negative whole number, so it isn't Natural." },
      { text: "It is an Integer — every integer is Rational too, but Integer is the smallest set here." },
    ],
  },
  {
    id: "zero",
    expr: "0",
    answer: "Integer",
    explanation: [
      { text: "0 is not a Natural number in this scheme — the naturals start at 1." },
      { text: "0 is an Integer (and Rational and Real too), so Integer is its smallest set." },
    ],
  },
  {
    id: "negsqrt9",
    expr: "-\\sqrt{9}",
    answer: "Integer",
    explanation: [
      { text: "Simplify first.", tex: "-\\sqrt{9} = -3" },
      { text: "$-3$ is negative, so it can't be Natural." },
      { text: "It's a whole negative number, so its smallest set is Integer." },
    ],
  },
  {
    id: "recurring3",
    expr: "0.\\overline{3}",
    answer: "Rational",
    explanation: [
      { text: "$0.\\overline{3}$ is a repeating decimal, equal to $1/3$.", tex: "0.\\overline{3} = \\dfrac{1}{3}" },
      { text: "It can be written as a fraction of integers, so it's Rational — and since it isn't whole, it's not an Integer." },
    ],
  },
  {
    id: "threequarters",
    expr: "\\dfrac{3}{4}",
    answer: "Rational",
    explanation: [
      { text: "$3/4$ is already a fraction of two integers with a nonzero denominator." },
      { text: "It's Rational, and since it isn't whole, it can't be an Integer or Natural." },
    ],
  },
  {
    id: "negthreequarters",
    expr: "-\\dfrac{3}{4}",
    answer: "Rational",
    explanation: [
      { text: "$-3/4$ is a fraction of two integers, so it's Rational." },
      { text: "It isn't whole, so it can't be an Integer or Natural." },
    ],
  },
  {
    id: "fourteenovertwo",
    expr: "\\dfrac{14}{2}",
    answer: "Natural",
    explanation: [
      { text: "Simplify the fraction first.", tex: "\\dfrac{14}{2} = 7" },
      { text: "7 is a positive whole counting number, so its smallest set is Natural, even though the question was posed as a fraction." },
    ],
  },
  {
    id: "pi",
    expr: "\\pi",
    answer: "Irrational",
    explanation: [
      { text: "$\\pi = 3.14159265\\ldots$ never terminates and never falls into a repeating block." },
      { text: "A decimal that neither terminates nor recurs can't be written as $p/q$, so $\\pi$ is Irrational." },
    ],
  },
  {
    id: "sqrt2",
    expr: "\\sqrt{2}",
    answer: "Irrational",
    explanation: [
      { text: "2 is not a perfect square, so $\\sqrt{2}$ doesn't simplify to a whole number." },
      { text: "Its decimal, $1.41421356\\ldots$, never terminates or repeats, so $\\sqrt{2}$ is Irrational." },
    ],
  },
  {
    id: "e",
    expr: "e",
    answer: "Irrational",
    explanation: [
      { text: "Euler's number is $e = 2.71828182\\ldots$" },
      { text: "Its decimal never terminates or repeats, so $e$ is Irrational." },
    ],
  },
  {
    id: "pattern",
    expr: "0.1010010001\\ldots",
    answer: "Irrational",
    explanation: [
      { text: "The gaps between the 1s keep growing by one more zero each time, so the pattern never settles into a repeating block." },
      { text: "A decimal that never terminates and never repeats can't be written as $p/q$, so it's Irrational." },
    ],
  },
  {
    id: "negsqrt16",
    expr: "-\\sqrt{16}",
    answer: "Integer",
    explanation: [
      { text: "Simplify first.", tex: "-\\sqrt{16} = -4" },
      { text: "$-4$ is negative, so it isn't Natural." },
      { text: "It's a whole negative number, so its smallest set is Integer." },
    ],
  },
  {
    id: "recurring18",
    expr: "0.\\overline{18}",
    answer: "Rational",
    explanation: [
      { text: "$0.\\overline{18}$ is a repeating decimal, equal to $2/11$.", tex: "0.\\overline{18} = \\dfrac{2}{11}" },
      { text: "It can be written as a ratio of integers, so it's Rational." },
    ],
  },
];

const CLASSIFICATION_CHOICES = ["Natural", "Integer", "Rational", "Irrational"] as const;

const numberClassification: PracticeSet = {
  id: "number-classification",
  title: "Classify the number",
  difficulty: 1,
  generate(rng): Question {
    const testCase = rng.pick(CLASSIFICATION_CASES);
    return {
      id: `number-classification-${testCase.id}`,
      prompt: "Which is the smallest set this number belongs to?",
      tex: testCase.expr,
      choices: rng.shuffle([...CLASSIFICATION_CHOICES]),
      answer: testCase.answer,
      explanation: testCase.explanation,
    };
  },
};

// ---------------------------------------------------------------------------
// Practice: powers-of-i
// ---------------------------------------------------------------------------

const POWER_OF_I_ANSWERS: Record<number, string> = { 0: "1", 1: "i", 2: "-1", 3: "-i" };

const powersOfI: PracticeSet = {
  id: "powers-of-i",
  title: "Powers of i",
  difficulty: 2,
  generate(rng): Question {
    const n = rng.int(5, 80);
    const remainder = n % 4;
    const cycles = (n - remainder) / 4;
    const answer = POWER_OF_I_ANSWERS[remainder];

    const explanation: Step[] =
      remainder === 0
        ? [
            { text: "Powers of $i$ repeat every 4 steps: $i^1=i,\\ i^2=-1,\\ i^3=-i,\\ i^4=1$." },
            {
              text: `${n} is a multiple of 4, since $4 \\times ${cycles} = ${n}$.`,
              tex: `i^{${n}} = (i^4)^{${cycles}} = 1^{${cycles}} = 1`,
            },
          ]
        : [
            { text: "Powers of $i$ repeat every 4 steps: $i^1=i,\\ i^2=-1,\\ i^3=-i,\\ i^4=1$." },
            {
              text: "Split the exponent into a multiple of 4 plus a remainder.",
              tex: `${n} = ${4 * cycles} + ${remainder}`,
            },
            {
              text: `$i^{${4 * cycles}} = 1$, so only the remainder term matters.`,
              tex: `i^{${n}} = i^{${4 * cycles}} \\cdot i^{${remainder}} = ${answer}`,
            },
          ];

    return {
      id: `powers-of-i-${n}`,
      prompt: `Evaluate $i^{${n}}$.`,
      answer,
      explanation,
    };
  },
};

// ---------------------------------------------------------------------------
// Topic
// ---------------------------------------------------------------------------

export const numberSystem: Topic = {
  slug: "number-system",
  title: "The Number System",
  blurb: "How natural numbers grow into integers, rationals, reals and complex numbers — and the properties that hold at every stage.",
  icon: "🔢",
  accent: "cyan",
  order: 60,
  status: "ready",
  lessons: [howTheSetsNestLesson, rationalVsIrrationalLesson, complexNumbersAndPropertiesLesson],
  practice: [numberClassification, powersOfI],
};
