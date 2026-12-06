import { Fragment } from "react";

import { getHighlightVariant, splitByHighlight } from "./lib";
import { Highlight } from "./Main";
import type { HighlightedTextProps } from "./types";

export function HighlightedText({
  text,
  highlight,
  className,
}: HighlightedTextProps) {
  const variant = getHighlightVariant(highlight);

  return (
    <>
      {splitByHighlight(text, highlight).map((part, index) => {
        if (!part.highlighted) {
          return <Fragment key={index}>{part.value}</Fragment>;
        }

        return (
          <Fragment key={index}>
            {part.value.split(" ").map((word, wordIndex) => (
              <Fragment key={wordIndex}>
                {wordIndex > 0 && " "}
                <Highlight variant={variant} className={className}>
                  {word}
                </Highlight>
              </Fragment>
            ))}
          </Fragment>
        );
      })}
    </>
  );
}
