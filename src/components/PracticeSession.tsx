"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import type { PracticeSet, Question } from "@/content/types";
import { getPracticeSet } from "@/content/registry";
import { createRng, randomSeed } from "@/lib/rng";
import { isCorrect } from "@/lib/answers";
import { useProgress } from "@/lib/progress";
import { RichText, Tex } from "@/components/Tex";

/**
 * The set is resolved here rather than passed in as a prop: a `PracticeSet`
 * carries a `generate` function, and functions are not serializable across the
 * server/client boundary. The server page passes plain ids instead.
 */
interface PracticeSessionProps {
  topicSlug: string;
  setId: string;
  questionCount?: number;
}

function generateQuestions(set: PracticeSet, count: number): Question[] {
  const rng = createRng(randomSeed());
  const questions: Question[] = [];
  for (let i = 0; i < count; i++) {
    questions.push(set.generate(rng));
  }
  return questions;
}

export function PracticeSession({ topicSlug, setId, questionCount = 8 }: PracticeSessionProps) {
  const { recordPractice } = useProgress();

  const set = useMemo<PracticeSet | undefined>(
    () => getPracticeSet(topicSlug, setId)?.set,
    [topicSlug, setId],
  );

  const [questions, setQuestions] = useState<Question[] | null>(null);
  const [index, setIndex] = useState(0);
  const [inputValue, setInputValue] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [wasCorrect, setWasCorrect] = useState(false);
  const [correctCount, setCorrectCount] = useState(0);
  const [finished, setFinished] = useState(false);
  const [recorded, setRecorded] = useState(false);

  const startSession = useCallback(() => {
    if (!set) return;
    setQuestions(generateQuestions(set, questionCount));
    setIndex(0);
    setInputValue("");
    setSubmitted(false);
    setWasCorrect(false);
    setCorrectCount(0);
    setFinished(false);
    setRecorded(false);
  }, [set, questionCount]);

  // Generate on the client only, so server and client markup agree on the
  // first render.
  useEffect(() => {
    startSession();
  }, [startSession]);

  const total = questions?.length ?? 0;
  const currentQuestion = questions?.[index];

  const handleSubmit = useCallback(
    (answer: string) => {
      if (!currentQuestion || submitted || answer.trim() === "") return;
      const correct = isCorrect(answer, currentQuestion);
      setWasCorrect(correct);
      setSubmitted(true);
      setInputValue(answer);
      if (correct) setCorrectCount((c) => c + 1);
    },
    [currentQuestion, submitted],
  );

  const handleNext = useCallback(() => {
    if (!questions) return;
    if (index + 1 >= questions.length) {
      setFinished(true);
    } else {
      setIndex((i) => i + 1);
      setInputValue("");
      setSubmitted(false);
      setWasCorrect(false);
    }
  }, [index, questions]);

  // Enter advances to the next question once the current one is answered.
  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Enter" && submitted && !finished) {
        event.preventDefault();
        handleNext();
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [submitted, finished, handleNext]);

  useEffect(() => {
    if (finished && !recorded && questions) {
      recordPractice(`${topicSlug}/${setId}`, { correct: correctCount, total: questions.length });
      setRecorded(true);
    }
  }, [finished, recorded, questions, recordPractice, topicSlug, setId, correctCount]);

  if (!questions) {
    return <p className="text-slate-400">Generating questions…</p>;
  }

  if (finished) {
    return (
      <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-6 text-center">
        <h2 className="text-xl font-semibold text-slate-100">Session complete</h2>
        <p className="mt-2 text-3xl font-bold text-sky-300">
          {correctCount} / {total}
        </p>
        <p className="mt-1 text-sm text-slate-400">questions correct</p>
        <div className="mt-6 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
          <button
            type="button"
            onClick={startSession}
            className="rounded-full bg-sky-500/10 px-5 py-2 text-sm font-medium text-sky-300 ring-1 ring-sky-500/30 transition-colors hover:bg-sky-500/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400"
          >
            Try new questions
          </button>
          <Link
            href={`/topics/${topicSlug}`}
            className="rounded-full border border-slate-700 px-5 py-2 text-sm font-medium text-slate-200 transition-colors hover:border-slate-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400"
          >
            Back to topic
          </Link>
        </div>
      </div>
    );
  }

  if (!currentQuestion) {
    return null;
  }

  return (
    <div className="space-y-5">
      <div>
        <div className="flex items-center justify-between text-sm text-slate-400">
          <span>
            Question {index + 1} of {total}
          </span>
          <span>
            Score: {correctCount}/{index + (submitted ? 1 : 0)}
          </span>
        </div>
        <div className="mt-2 h-1.5 w-full rounded-full bg-slate-800">
          <div
            className="h-1.5 rounded-full bg-sky-500 transition-all"
            style={{ width: `${((index + (submitted ? 1 : 0)) / total) * 100}%` }}
          />
        </div>
      </div>

      <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-6">
        <p className="text-lg leading-relaxed text-slate-100">
          <RichText content={currentQuestion.prompt} />
        </p>
        {currentQuestion.tex && (
          <div className="mt-3">
            <Tex tex={currentQuestion.tex} block />
          </div>
        )}

        <div className="mt-5">
          {currentQuestion.choices ? (
            <div className="grid gap-2 sm:grid-cols-2">
              {currentQuestion.choices.map((choice) => {
                const isSelected = submitted && inputValue === choice;
                const isAnswer = submitted && isCorrect(choice, currentQuestion);
                let style =
                  "border-slate-700 bg-slate-800/50 text-slate-200 hover:border-slate-500";
                if (submitted && isAnswer) {
                  style = "border-emerald-500/50 bg-emerald-500/10 text-emerald-200";
                } else if (isSelected && !isAnswer) {
                  style = "border-rose-500/50 bg-rose-500/10 text-rose-200";
                }
                return (
                  <button
                    key={choice}
                    type="button"
                    disabled={submitted}
                    onClick={() => handleSubmit(choice)}
                    className={`rounded-lg border px-4 py-2.5 text-left transition-colors disabled:cursor-not-allowed focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400 ${style}`}
                  >
                    <RichText content={choice} />
                  </button>
                );
              })}
            </div>
          ) : (
            <form
              onSubmit={(event) => {
                event.preventDefault();
                handleSubmit(inputValue);
              }}
              className="flex gap-2"
            >
              <input
                type="text"
                value={inputValue}
                disabled={submitted}
                onChange={(event) => setInputValue(event.target.value)}
                placeholder="Your answer"
                aria-label="Your answer"
                className="w-full rounded-lg border border-slate-700 bg-slate-800/50 px-3 py-2 text-slate-100 placeholder:text-slate-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400 disabled:opacity-60"
              />
              <button
                type="submit"
                disabled={submitted}
                className="shrink-0 rounded-lg bg-sky-500/10 px-4 py-2 text-sm font-medium text-sky-300 ring-1 ring-sky-500/30 transition-colors hover:bg-sky-500/20 disabled:cursor-not-allowed disabled:opacity-60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400"
              >
                Submit
              </button>
            </form>
          )}
        </div>

        {submitted && (
          <div className="mt-5 space-y-3 border-t border-slate-800 pt-4">
            <p
              className={
                wasCorrect
                  ? "font-medium text-emerald-300"
                  : "font-medium text-rose-300"
              }
            >
              {wasCorrect ? "Correct!" : "Not quite."}
            </p>
            {!wasCorrect && (
              <p className="text-sm text-slate-300">
                Correct answer: <span className="font-medium">{currentQuestion.answer}</span>
              </p>
            )}
            {currentQuestion.explanation.length > 0 && (
              <ol className="list-decimal space-y-2 pl-5 text-sm text-slate-300">
                {currentQuestion.explanation.map((step, stepIndex) => (
                  <li key={stepIndex}>
                    <RichText content={step.text} />
                    {step.tex && (
                      <div className="mt-1">
                        <Tex tex={step.tex} block />
                      </div>
                    )}
                  </li>
                ))}
              </ol>
            )}
            <button
              type="button"
              onClick={handleNext}
              className="rounded-full bg-sky-500/10 px-5 py-2 text-sm font-medium text-sky-300 ring-1 ring-sky-500/30 transition-colors hover:bg-sky-500/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400"
            >
              Next
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
