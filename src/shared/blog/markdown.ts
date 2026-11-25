import type { Block } from "./blocks";
import { BLOG_LIMITS, CODE_LANGUAGES } from "./constants";
import { createId } from "./factory";

type CalloutTone = Extract<Block, { type: "callout" }>["tone"];

const FENCE = /^```\s*([\w+#-]*)/;
const HEADING = /^(#{1,6})\s+(.*)$/;
const DIVIDER = /^(?:-{3,}|\*{3,}|_{3,})$/;
const BULLET = /^\s*[-*+]\s+(.*)$/;
const ORDERED = /^\s*\d+[.)]\s+(.*)$/;
const QUOTE = /^\s*>\s?/;
const IMAGE = /^!\[([^\]]*)\]\(([^)\s]+)(?:\s+"[^"]*")?\)$/;
const TABLE_ROW = /^\s*\|.*\|\s*$/;
const CALLOUT =
  /^\[!(NOTE|TIP|IMPORTANT|WARNING|CAUTION|INFO|SUCCESS|DANGER)\]\s*(.*)$/i;
const BLOCK_START =
  /^(#{1,6}\s|[-*+]\s|\d+[.)]\s|>\s?|```|\||!\[.*\]\(|(?:-{3,}|\*{3,}|_{3,})$)/;

const LANGUAGE_ALIASES: Record<string, string> = {
  ts: "typescript",
  js: "javascript",
  sh: "bash",
  shell: "bash",
  zsh: "bash",
  py: "python",
  yml: "yaml",
  md: "markdown",
  text: "plaintext",
  txt: "plaintext",
  "": "plaintext",
};

const TONES: Record<string, CalloutTone> = {
  NOTE: "info",
  INFO: "info",
  TIP: "success",
  SUCCESS: "success",
  WARNING: "warning",
  IMPORTANT: "danger",
  CAUTION: "danger",
  DANGER: "danger",
};

function toLanguage(raw: string) {
  const key = raw.toLowerCase();
  const mapped = LANGUAGE_ALIASES[key] ?? key;

  return (CODE_LANGUAGES as readonly string[]).includes(mapped)
    ? mapped
    : "plaintext";
}

function normalizeInline(value: string) {
  return value
    .replace(/__(.+?)__/g, "**$1**")
    .replace(/(^|[\s(])_([^_\s][^_]*?)_(?=$|[\s).,!?:;])/g, "$1*$2*")
    .trim();
}

function isTableSeparator(line: string) {
  return /^[\s|:-]+$/.test(line) && line.includes("-") && line.includes("|");
}

function splitRow(line: string) {
  return line
    .trim()
    .replace(/^\||\|$/g, "")
    .split("|")
    .map((cell) => normalizeInline(cell).slice(0, 500))
    .slice(0, BLOG_LIMITS.table.cols);
}

function startsBlock(line: string) {
  return BLOCK_START.test(line.trim());
}

export function looksLikeMarkdown(text: string) {
  const lines = text.split("\n").filter((line) => line.trim());

  if (lines.length < 2) return false;

  return (
    lines.some((line) => BLOCK_START.test(line.trim())) || /\n\s*\n/.test(text)
  );
}

export function markdownToBlocks(source: string): Block[] {
  const lines = source.replace(/\r\n?/g, "\n").split("\n");
  const blocks: Block[] = [];
  let index = 0;

  while (index < lines.length && blocks.length < BLOG_LIMITS.blocks.max) {
    const line = lines[index];
    const trimmed = line.trim();

    if (!trimmed) {
      index += 1;
      continue;
    }

    const fence = FENCE.exec(trimmed);

    if (fence) {
      const body: string[] = [];

      index += 1;

      while (index < lines.length && !lines[index].trim().startsWith("```")) {
        body.push(lines[index]);
        index += 1;
      }

      index += 1;

      blocks.push({
        id: createId(),
        type: "code",
        language: toLanguage(fence[1]),
        filename: "",
        code: body.join("\n").slice(0, BLOG_LIMITS.code.max),
      });
      continue;
    }

    const heading = HEADING.exec(trimmed);

    if (heading) {
      blocks.push({
        id: createId(),
        type: "heading",
        level: Math.min(4, Math.max(2, heading[1].length)) as 2 | 3 | 4,
        text: normalizeInline(heading[2]).slice(0, 200),
      });
      index += 1;
      continue;
    }

    if (DIVIDER.test(trimmed)) {
      blocks.push({ id: createId(), type: "divider" });
      index += 1;
      continue;
    }

    const image = IMAGE.exec(trimmed);

    if (image) {
      blocks.push({
        id: createId(),
        type: "image",
        url: "",
        publicId: "",
        width: 0,
        height: 0,
        alt: image[1].trim().slice(0, 200),
        caption: "",
      });
      index += 1;
      continue;
    }

    if (TABLE_ROW.test(line)) {
      const rows: string[][] = [];
      let header = false;

      while (index < lines.length && TABLE_ROW.test(lines[index])) {
        if (isTableSeparator(lines[index])) {
          header = rows.length === 1;
        } else {
          rows.push(splitRow(lines[index]));
        }

        index += 1;
      }

      const width = Math.max(0, ...rows.map((row) => row.length));

      blocks.push({
        id: createId(),
        type: "table",
        header,
        rows: rows
          .slice(0, BLOG_LIMITS.table.rows)
          .map((row) => [
            ...row,
            ...Array<string>(width - row.length).fill(""),
          ]),
      });
      continue;
    }

    if (QUOTE.test(line)) {
      const quoted: string[] = [];

      while (index < lines.length && QUOTE.test(lines[index])) {
        quoted.push(lines[index].replace(QUOTE, ""));
        index += 1;
      }

      const callout = CALLOUT.exec(quoted[0] ?? "");

      if (callout) {
        blocks.push({
          id: createId(),
          type: "callout",
          tone: TONES[callout[1].toUpperCase()] ?? "info",
          title: "",
          text: normalizeInline(
            [callout[2], ...quoted.slice(1)].filter(Boolean).join(" "),
          ).slice(0, BLOG_LIMITS.text.max),
        });
      } else {
        blocks.push({
          id: createId(),
          type: "quote",
          text: normalizeInline(quoted.join(" ")).slice(
            0,
            BLOG_LIMITS.text.max,
          ),
          cite: "",
        });
      }

      continue;
    }

    if (BULLET.test(line) || ORDERED.test(line)) {
      const ordered = ORDERED.test(line);
      const pattern = ordered ? ORDERED : BULLET;
      const items: string[] = [];

      while (index < lines.length) {
        const match = pattern.exec(lines[index]);

        if (!match) break;

        items.push(normalizeInline(match[1]).slice(0, 1000));
        index += 1;
      }

      blocks.push({
        id: createId(),
        type: "list",
        ordered,
        items: items.slice(0, BLOG_LIMITS.list.items),
      });
      continue;
    }

    const paragraph: string[] = [];

    while (
      index < lines.length &&
      lines[index].trim() &&
      (paragraph.length === 0 || !startsBlock(lines[index]))
    ) {
      paragraph.push(lines[index].trim());
      index += 1;
    }

    if (paragraph.length === 0) {
      index += 1;
      continue;
    }

    blocks.push({
      id: createId(),
      type: "paragraph",
      text: normalizeInline(paragraph.join(" ")).slice(0, BLOG_LIMITS.text.max),
    });
  }

  return blocks;
}
