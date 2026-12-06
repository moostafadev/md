import { Fragment } from "react";
import type { ReactNode } from "react";

import { Highlight, getHighlightVariant } from "@/components/custom/highlight";

const TITLE_DELAY = 50;
const WORD_STEP = 70;

type HeroItemProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
};

type HeroTitleProps = {
  text: string;
  highlight?: string;
  className?: string;
};

export function HeroItem({
  children,
  className = "",
  delay = 0,
}: HeroItemProps) {
  return (
    <div
      className={`hero-rise ${className}`}
      style={{ animationDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}

export function HeroTitle({ text, highlight = "", className }: HeroTitleProps) {
  const highlighted = new Set(highlight.split(" ").filter(Boolean));
  const variant = getHighlightVariant(highlight);

  return (
    <h1 className={className}>
      {text.split(" ").map((word, index) => {
        const wordProps = {
          className: "hero-rise-word inline-block",
          style: { animationDelay: `${TITLE_DELAY + index * WORD_STEP}ms` },
        };

        return (
          <Fragment key={`${word}-${index}`}>
            {highlighted.has(word) ? (
              <Highlight variant={variant} {...wordProps}>
                {word}
              </Highlight>
            ) : (
              <span {...wordProps}>{word}</span>
            )}{" "}
          </Fragment>
        );
      })}
    </h1>
  );
}
