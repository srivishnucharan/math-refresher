import type { AccentName } from "@/content/types";

/**
 * Visual accent tokens per topic. Tailwind v4 cannot see dynamically built
 * class names, so every class string here is written out literally.
 */
export const ACCENTS: Record<
  AccentName,
  { chip: string; ring: string; text: string; glow: string }
> = {
  sky: {
    chip: "bg-sky-500/10 text-sky-300 ring-sky-500/30",
    ring: "ring-sky-500/30",
    text: "text-sky-300",
    glow: "from-sky-500/20 via-sky-500/5 to-transparent",
  },
  violet: {
    chip: "bg-violet-500/10 text-violet-300 ring-violet-500/30",
    ring: "ring-violet-500/30",
    text: "text-violet-300",
    glow: "from-violet-500/20 via-violet-500/5 to-transparent",
  },
  emerald: {
    chip: "bg-emerald-500/10 text-emerald-300 ring-emerald-500/30",
    ring: "ring-emerald-500/30",
    text: "text-emerald-300",
    glow: "from-emerald-500/20 via-emerald-500/5 to-transparent",
  },
  amber: {
    chip: "bg-amber-500/10 text-amber-300 ring-amber-500/30",
    ring: "ring-amber-500/30",
    text: "text-amber-300",
    glow: "from-amber-500/20 via-amber-500/5 to-transparent",
  },
  rose: {
    chip: "bg-rose-500/10 text-rose-300 ring-rose-500/30",
    ring: "ring-rose-500/30",
    text: "text-rose-300",
    glow: "from-rose-500/20 via-rose-500/5 to-transparent",
  },
  cyan: {
    chip: "bg-cyan-500/10 text-cyan-300 ring-cyan-500/30",
    ring: "ring-cyan-500/30",
    text: "text-cyan-300",
    glow: "from-cyan-500/20 via-cyan-500/5 to-transparent",
  },
  indigo: {
    chip: "bg-indigo-500/10 text-indigo-300 ring-indigo-500/30",
    ring: "ring-indigo-500/30",
    text: "text-indigo-300",
    glow: "from-indigo-500/20 via-indigo-500/5 to-transparent",
  },
};
