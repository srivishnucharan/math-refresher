import type { LessonBlock, Step } from "@/content/types";
import { RichText, Tex } from "@/components/Tex";

function StepRow({ step }: { step: Step }) {
  return (
    <div className="space-y-1">
      <RichText content={step.text} />
      {step.tex && (
        <div className="pl-1">
          <Tex tex={step.tex} block />
        </div>
      )}
    </div>
  );
}

const CALLOUT_STYLES: Record<"tip" | "warn" | "key", string> = {
  tip: "border-sky-500/30 bg-sky-500/10 text-sky-100",
  warn: "border-amber-500/30 bg-amber-500/10 text-amber-100",
  key: "border-emerald-500/30 bg-emerald-500/10 text-emerald-100",
};

export function LessonBlocks({ blocks }: { blocks: LessonBlock[] }) {
  return (
    <div className="space-y-6">
      {blocks.map((block, index) => (
        <LessonBlockView key={index} block={block} />
      ))}
    </div>
  );
}

function LessonBlockView({ block }: { block: LessonBlock }) {
  switch (block.kind) {
    case "text":
      return (
        <p className="leading-relaxed text-slate-200">
          <RichText content={block.content} />
        </p>
      );

    case "math":
      return (
        <figure className="my-2 flex flex-col items-center gap-2">
          <div className="overflow-x-auto">
            <Tex tex={block.tex} block />
          </div>
          {block.caption && (
            <figcaption className="text-sm text-slate-400">
              <RichText content={block.caption} />
            </figcaption>
          )}
        </figure>
      );

    case "callout": {
      const style = CALLOUT_STYLES[block.tone];
      return (
        <div className={`rounded-lg border px-4 py-3 ${style}`}>
          {block.title && (
            <p className="mb-1 font-semibold">
              <RichText content={block.title} />
            </p>
          )}
          <div className="leading-relaxed">
            <RichText content={block.content} />
          </div>
        </div>
      );
    }

    case "steps":
      return (
        <div className="space-y-3">
          {block.title && (
            <h3 className="font-semibold text-slate-100">
              <RichText content={block.title} />
            </h3>
          )}
          <ol className="list-decimal space-y-3 pl-5">
            {block.steps.map((step, index) => (
              <li key={index} className="text-slate-200">
                <StepRow step={step} />
              </li>
            ))}
          </ol>
        </div>
      );

    case "example":
      return (
        <details className="group rounded-lg border border-slate-700 bg-slate-800/40 px-4 py-3">
          <summary className="cursor-pointer list-none font-medium text-slate-100 marker:content-none">
            <span className="text-slate-100">
              <RichText content={block.prompt} />
            </span>
            <span className="ml-2 text-sm text-slate-400 group-open:hidden">
              Show solution
            </span>
          </summary>
          <ol className="mt-3 list-decimal space-y-3 border-t border-slate-700 pl-5 pt-3">
            {block.solution.map((step, index) => (
              <li key={index} className="text-slate-200">
                <StepRow step={step} />
              </li>
            ))}
          </ol>
        </details>
      );

    case "table":
      return (
        <figure className="space-y-2">
          <div className="overflow-x-auto rounded-lg border border-slate-700">
            <table className="w-full min-w-full text-left text-sm text-slate-200">
              <thead className="bg-slate-800/60">
                <tr>
                  {block.headers.map((header, index) => (
                    <th key={index} className="px-3 py-2 font-semibold text-slate-100">
                      <RichText content={header} />
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {block.rows.map((row, rowIndex) => (
                  <tr key={rowIndex} className="border-t border-slate-700">
                    {row.map((cell, cellIndex) => (
                      <td key={cellIndex} className="px-3 py-2">
                        <RichText content={cell} />
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {block.caption && (
            <figcaption className="text-sm text-slate-400">
              <RichText content={block.caption} />
            </figcaption>
          )}
        </figure>
      );

    default: {
      const exhaustiveCheck: never = block;
      throw new Error(`Unhandled lesson block kind: ${JSON.stringify(exhaustiveCheck)}`);
    }
  }
}
