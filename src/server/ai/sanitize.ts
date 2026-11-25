import { blocksSchema } from "@/shared/blog/blocks";
import type { Block } from "@/shared/blog/blocks";
import { cleanBlock, isMeaningful } from "@/shared/blog/clean";
import { CODE_LANGUAGES } from "@/shared/blog/constants";
import { createId } from "@/shared/blog/factory";

import { AiError } from "./errors";

type RawBlock = Record<string, unknown>;

const LINK = /\[([^\]]+)\]\([^)]*\)/g;

const DROPPED_TYPES = new Set(["video", "gallery"]);

const DEFAULTS: Record<string, RawBlock> = {
  heading: { level: 2 },
  list: { ordered: false },
  quote: { cite: "" },
  callout: { tone: "info", title: "" },
  code: { language: "plaintext", filename: "" },
  image: { alt: "", caption: "" },
  table: { header: true },
  cta: { text: "", url: "/contact" },
};

const strip = (value: string) => value.replace(LINK, "$1");

function normalizeRaw(raw: RawBlock): RawBlock {
  const type = typeof raw.type === "string" ? raw.type : "";
  const merged: RawBlock = { ...DEFAULTS[type], ...raw, id: createId() };

  if (type === "image") {
    Object.assign(merged, { url: "", publicId: "", width: 0, height: 0 });
  }

  if (type === "heading") {
    merged.level = Math.min(4, Math.max(2, Number(merged.level) || 2));
  }

  if (
    type === "code" &&
    !(CODE_LANGUAGES as readonly string[]).includes(String(merged.language))
  ) {
    merged.language = "plaintext";
  }

  if (type === "cta" && !/^\/(?!\/)/.test(String(merged.url))) {
    merged.url = "/contact";
  }

  if (type === "list" && Array.isArray(merged.items)) {
    merged.items = merged.items.map((item) => String(item));
  }

  if (type === "table" && Array.isArray(merged.rows)) {
    merged.rows = merged.rows.map((row) =>
      Array.isArray(row) ? row.map((cell) => String(cell)) : [],
    );
  }

  return merged;
}

function stripBlockLinks(block: Block): Block {
  switch (block.type) {
    case "heading":
    case "paragraph":
      return { ...block, text: strip(block.text) };
    case "quote":
      return { ...block, text: strip(block.text), cite: strip(block.cite) };
    case "callout":
      return { ...block, title: strip(block.title), text: strip(block.text) };
    case "list":
      return { ...block, items: block.items.map(strip) };
    case "table":
      return { ...block, rows: block.rows.map((row) => row.map(strip)) };
    case "faq":
      return {
        ...block,
        items: block.items.map((item) => ({
          question: strip(item.question),
          answer: strip(item.answer),
        })),
      };
    case "cta":
      return { ...block, title: strip(block.title), text: strip(block.text) };
    default:
      return block;
  }
}

export function sanitizeBlocks(raw: RawBlock[]): Block[] {
  const prepared = raw
    .filter((item) => !DROPPED_TYPES.has(String(item.type)))
    .map(normalizeRaw);

  const parsed = blocksSchema.safeParse(prepared);

  if (!parsed.success) throw new AiError("invalid");

  return parsed.data
    .map(stripBlockLinks)
    .map(cleanBlock)
    .filter((block) => block.type === "image" || isMeaningful(block));
}
