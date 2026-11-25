import type { Block } from "./blocks";
import { BLOG_LIMITS } from "./constants";
import { stripInline } from "./inline";
import { getBlockText } from "./reading-time";

const LEAD_LENGTH = 200;
const DESCRIPTION_LENGTH = 160;

const STOP_WORDS = new Set([
  "the",
  "and",
  "for",
  "with",
  "that",
  "this",
  "from",
  "are",
  "you",
  "your",
  "was",
  "have",
  "has",
  "not",
  "but",
  "can",
  "will",
  "use",
  "using",
  "how",
  "what",
  "when",
  "into",
  "about",
  "more",
  "than",
  "then",
  "them",
  "they",
  "their",
  "there",
  "each",
  "any",
  "all",
  "one",
  "its",
  "also",
  "which",
  "these",
  "those",
  "such",
  "like",
  "just",
  "only",
  "over",
  "most",
  "some",
  "need",
  "does",
  "should",
  "would",
  "could",
  "may",
  "let",
  "التي",
  "الذي",
  "هذا",
  "هذه",
  "ذلك",
  "على",
  "إلى",
  "عند",
  "مع",
  "ثم",
  "لكن",
  "كما",
  "بعد",
  "قبل",
  "حيث",
  "كان",
  "يمكن",
  "بين",
  "لأن",
  "حتى",
  "دون",
  "عندما",
  "أكثر",
  "غير",
  "نحو",
  "منذ",
  "خلال",
  "أيضًا",
  "أيضا",
  "هناك",
  "التى",
  "الذين",
  "جدا",
  "جدًا",
]);

function truncate(value: string, max: number) {
  if (value.length <= max) return value;

  const cut = value.slice(0, max - 1);
  const space = cut.lastIndexOf(" ");

  return `${(space > max * 0.6 ? cut.slice(0, space) : cut).trimEnd()}…`;
}

function getLead(blocks: Block[]) {
  let text = "";

  for (const block of blocks) {
    if (block.type !== "paragraph") continue;

    const value = stripInline(block.text).replace(/\s+/g, " ").trim();

    if (!value) continue;

    text = text ? `${text} ${value}` : value;

    if (text.length >= LEAD_LENGTH) break;
  }

  return text;
}

export function buildExcerpt(blocks: Block[]) {
  const lead = truncate(getLead(blocks), LEAD_LENGTH);

  return lead.length >= BLOG_LIMITS.excerpt.min ? lead : "";
}

export function buildSeoDescription(blocks: Block[]) {
  const lead = truncate(getLead(blocks), DESCRIPTION_LENGTH);

  return lead.length >= BLOG_LIMITS.seoDescription.min ? lead : "";
}

export function buildSeoTitle(title: string) {
  const value = truncate(
    title.replace(/\s+/g, " ").trim(),
    BLOG_LIMITS.seoTitle.max,
  );

  return value.length >= BLOG_LIMITS.seoTitle.min ? value : "";
}

export function buildKeywords(title: string, blocks: Block[]) {
  const counts = new Map<string, { word: string; count: number }>();
  const text = [title, ...blocks.map(getBlockText)].join(" ");
  const lowerTitle = title.toLowerCase();

  for (const match of text.matchAll(
    /[A-Za-z][A-Za-z0-9.+#-]{1,29}|[\u0600-\u06FF]{4,30}/g,
  )) {
    const word = match[0].replace(/[.-]+$/, "");
    const key = word.toLowerCase();

    if (word.length < 3 || STOP_WORDS.has(key)) continue;

    const current = counts.get(key);

    counts.set(key, { word, count: (current?.count ?? 0) + 1 });
  }

  return [...counts.entries()]
    .map(([key, { word, count }]) => ({
      word,
      score: count + (lowerTitle.includes(key) ? 5 : 0),
    }))
    .filter((item) => item.score >= 2)
    .sort((a, b) => b.score - a.score)
    .slice(0, BLOG_LIMITS.keywords.count)
    .map((item) => item.word)
    .join(", ");
}
