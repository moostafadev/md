import { Fragment } from "react";
import type { ReactNode } from "react";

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

  return (
    <h1 className={className}>
      {text.split(" ").map((word, index) => (
        <Fragment key={`${word}-${index}`}>
          <span
            className={`hero-rise-word inline-block ${
              highlighted.has(word) ? "text-primary" : ""
            }`}
            style={{ animationDelay: `${TITLE_DELAY + index * WORD_STEP}ms` }}
          >
            {word}
          </span>{" "}
        </Fragment>
      ))}
    </h1>
  );
}
