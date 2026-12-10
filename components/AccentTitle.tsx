import { Fragment } from "react";

type AccentTitleProps = {
  /** Líneas separadas por `|`. El texto entre `*asteriscos*` se pinta en dorado. */
  text: string;
  as?: "h1" | "h2" | "h3" | "p";
  className?: string;
};

function renderLine(line: string) {
  return line.split(/(\*[^*]+\*)/g).map((part, index) => {
    if (part.startsWith("*") && part.endsWith("*")) {
      return <em key={index}>{part.slice(1, -1)}</em>;
    }
    return <Fragment key={index}>{part}</Fragment>;
  });
}

/** Titular con saltos de línea y acentos dorados definidos desde `lib/content.ts`. */
export function AccentTitle({ text, as: Tag = "h2", className }: AccentTitleProps) {
  const lines = text.split("|");

  return (
    <Tag className={className}>
      {lines.map((line, index) => (
        <Fragment key={index}>
          {renderLine(line)}
          {index < lines.length - 1 ? <br /> : null}
        </Fragment>
      ))}
    </Tag>
  );
}
