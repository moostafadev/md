export const AI_LIMITS = {
  topic: { min: 3, max: 500 },
  notes: { maxWords: 2000, maxChars: 50_000 },
  text: { min: 1, max: 5000 },
  title: { max: 200 },
  excerpt: { max: 500 },
  images: { max: 5 },
  suggestions: { titles: 5, tags: 5 },
  context: { chars: 6000 },
} as const;

export const ARTICLE_LENGTHS = ["short", "medium", "long"] as const;

export const REWRITE_MODES = [
  "shorten",
  "expand",
  "formal",
  "friendly",
  "fix",
] as const;

export type ArticleLength = (typeof ARTICLE_LENGTHS)[number];

export type RewriteMode = (typeof REWRITE_MODES)[number];
