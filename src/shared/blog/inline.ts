export type InlineNode =
  | { type: "text"; value: string }
  | { type: "code"; value: string }
  | { type: "break" }
  | { type: "bold" | "italic" | "strike" | "mark"; children: InlineNode[] }
  | { type: "link"; href: string; children: InlineNode[] };

const PATTERN =
  /`(.+?)`|\*\*(.+?)\*\*|~~(.+?)~~|==(.+?)==|\[(.+?)\]\(([^\s)]+)\)|\*(.+?)\*|\n/g;

export function isSafeHref(value: string) {
  return /^(https?:\/\/|mailto:|tel:|\/(?!\/)|#)/i.test(value.trim());
}

export function parseInline(input: string): InlineNode[] {
  const nodes: InlineNode[] = [];
  let cursor = 0;

  for (const match of input.matchAll(PATTERN)) {
    const index = match.index ?? 0;
    const [full, code, bold, strike, mark, linkText, href, italic] = match;

    if (index > cursor) {
      nodes.push({ type: "text", value: input.slice(cursor, index) });
    }

    if (code !== undefined) {
      nodes.push({ type: "code", value: code });
    } else if (bold !== undefined) {
      nodes.push({ type: "bold", children: parseInline(bold) });
    } else if (strike !== undefined) {
      nodes.push({ type: "strike", children: parseInline(strike) });
    } else if (mark !== undefined) {
      nodes.push({ type: "mark", children: parseInline(mark) });
    } else if (linkText !== undefined && href !== undefined) {
      nodes.push(
        isSafeHref(href)
          ? { type: "link", href, children: parseInline(linkText) }
          : { type: "text", value: full },
      );
    } else if (italic !== undefined) {
      nodes.push({ type: "italic", children: parseInline(italic) });
    } else {
      nodes.push({ type: "break" });
    }

    cursor = index + full.length;
  }

  if (cursor < input.length) {
    nodes.push({ type: "text", value: input.slice(cursor) });
  }

  return nodes;
}

export function toPlainText(nodes: InlineNode[]): string {
  return nodes
    .map((node) => {
      if (node.type === "text" || node.type === "code") return node.value;
      if (node.type === "break") return " ";

      return toPlainText(node.children);
    })
    .join("");
}

export function stripInline(value: string) {
  return toPlainText(parseInline(value));
}
