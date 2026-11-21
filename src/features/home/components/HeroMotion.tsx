"use client";

import { Fragment } from "react";
import { MotionConfig, motion } from "motion/react";
import type { Variants } from "motion/react";
import type { ReactNode } from "react";

const EASE = [0.22, 1, 0.36, 1] as const;

const stagger: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1, delayChildren: 0.05 } },
};

const wordsStagger: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.07 } },
};

const rise: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } },
};

const riseWord: Variants = {
  hidden: { y: 24 },
  show: { y: 0, transition: { duration: 0.6, ease: EASE } },
};

type HeroStaggerProps = {
  children: ReactNode;
  className?: string;
};

type HeroItemProps = {
  children: ReactNode;
  className?: string;
};

type HeroTitleProps = {
  text: string;
  highlight?: string;
  className?: string;
};

export function HeroStagger({ children, className }: HeroStaggerProps) {
  return (
    <MotionConfig reducedMotion="user">
      <motion.div
        variants={stagger}
        initial="hidden"
        animate="show"
        className={className}
      >
        {children}
      </motion.div>
    </MotionConfig>
  );
}

export function HeroItem({ children, className }: HeroItemProps) {
  return (
    <motion.div variants={rise} className={className}>
      {children}
    </motion.div>
  );
}

export function HeroTitle({ text, highlight = "", className }: HeroTitleProps) {
  const highlighted = new Set(highlight.split(" ").filter(Boolean));

  return (
    <motion.h1 variants={wordsStagger} className={className}>
      {text.split(" ").map((word, index) => (
        <Fragment key={`${word}-${index}`}>
          <motion.span
            variants={riseWord}
            className={`inline-block ${highlighted.has(word) ? "text-primary" : ""}`}
          >
            {word}
          </motion.span>{" "}
        </Fragment>
      ))}
    </motion.h1>
  );
}
