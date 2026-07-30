import katex from "katex";

interface TexProps {
  tex: string;
  block?: boolean;
}

/**
 * Renders a raw KaTeX string. Content is authored by us (not user input), so
 * `dangerouslySetInnerHTML` is safe here.
 */
export function Tex({ tex, block }: TexProps) {
  const html = katex.renderToString(tex, {
    displayMode: !!block,
    throwOnError: false,
    strict: false,
  });

  if (block) {
    return <div className="katex-block" dangerouslySetInnerHTML={{ __html: html }} />;
  }
  return <span dangerouslySetInnerHTML={{ __html: html }} />;
}

interface RichTextProps {
  content: string;
  className?: string;
}

/**
 * Splits `content` on `$...$` pairs, rendering the odd segments as inline
 * `<Tex>` and the even segments as plain text. Handles content with no
 * dollar signs and an unmatched trailing `$` (rendered literally).
 */
export function RichText({ content, className }: RichTextProps) {
  const parts = content.split("$");

  // An unmatched trailing "$" produces an odd number of parts where the
  // last "math" segment was never closed. If the split produced an even
  // count of parts (i.e. an odd number of "$" characters), the final
  // segment isn't real math — stitch it back together as plain text.
  const hasUnmatchedDollar = parts.length % 2 === 0;

  return (
    <span className={className}>
      {parts.map((part, index) => {
        const isMathSegment = index % 2 === 1 && !(hasUnmatchedDollar && index === parts.length - 1);
        if (isMathSegment) {
          return <Tex key={index} tex={part} />;
        }
        // Plain text segment. If this is the tail of an unmatched "$",
        // re-attach the literal dollar sign.
        const text =
          hasUnmatchedDollar && index === parts.length - 1 ? `$${part}` : part;
        return <span key={index}>{text}</span>;
      })}
    </span>
  );
}
