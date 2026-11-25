export const BLOG_LIMITS = {
  title: { min: 2, max: 120 },
  excerpt: { min: 10, max: 300 },
  slug: { min: 2, max: 120 },
  seoTitle: { min: 10, max: 70 },
  seoDescription: { min: 50, max: 160 },
  keywords: { max: 400, count: 10, tagMax: 30 },
  tags: { count: 10 },
  term: {
    title: { min: 2, max: 60 },
    slug: { min: 2, max: 80 },
  },
  blocks: { max: 200 },
  text: { max: 5000 },
  code: { max: 20000 },
  url: { max: 500 },
  list: { items: 50 },
  table: { rows: 30, cols: 8 },
  faq: { items: 20 },
  gallery: { images: 12 },
} as const;

export const POST_STATUSES = ["DRAFT", "PUBLISHED", "SCHEDULED"] as const;

export const TERM_KINDS = ["CATEGORY", "TAG"] as const;

export const BLOCK_TYPES = [
  "heading",
  "paragraph",
  "list",
  "quote",
  "callout",
  "code",
  "image",
  "gallery",
  "video",
  "table",
  "divider",
  "faq",
  "cta",
] as const;

export const CALLOUT_TONES = ["info", "success", "warning", "danger"] as const;

export const HEADING_LEVELS = [2, 3, 4] as const;

export const CODE_LANGUAGES = [
  "plaintext",
  "javascript",
  "typescript",
  "tsx",
  "jsx",
  "html",
  "css",
  "json",
  "bash",
  "python",
  "sql",
  "prisma",
  "yaml",
  "markdown",
] as const;

export const WORDS_PER_MINUTE = 200;

export const BLOG_TIME_ZONE = "Africa/Cairo";

export type PostStatus = (typeof POST_STATUSES)[number];

export type TermKind = (typeof TERM_KINDS)[number];
