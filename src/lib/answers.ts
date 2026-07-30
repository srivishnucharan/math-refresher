import type { Question } from "@/content/types";

/**
 * Normalizes a free-response answer so trivial formatting differences
 * (whitespace, case, unicode minus, a trailing period, a leading zero
 * before a decimal point, an "x=" prefix) don't count as wrong.
 *
 * Pure and dependency-free.
 */
export function normalizeAnswer(input: string): string {
  let value = input.trim().toLowerCase();

  // Unicode minus to ASCII hyphen.
  value = value.replace(/−/g, "-");

  // Strip whitespace everywhere.
  value = value.replace(/\s+/g, "");

  // Strip dollar signs and LaTeX thin-space markers.
  value = value.replace(/\$/g, "");
  value = value.replace(/\\,/g, "");

  // Strip a trailing period.
  value = value.replace(/\.$/, "");

  // Collapse a leading "x=" / "y=" (or any single-letter variable "=") prefix.
  value = value.replace(/^[a-z]=/, "");

  // Treat 0.5 and .5 alike: strip a leading 0 before a decimal point.
  value = value.replace(/^0(\.\d)/, "$1");
  value = value.replace(/^-0(\.\d)/, "-$1");

  return value;
}

/**
 * Checks a raw user answer against a question's canonical answer and any
 * accepted alternate spellings, after normalization.
 */
export function isCorrect(input: string, question: Question): boolean {
  const normalizedInput = normalizeAnswer(input);
  const candidates = [question.answer, ...(question.accepts ?? [])];
  return candidates.some((candidate) => normalizeAnswer(candidate) === normalizedInput);
}
