import type { Block, BlockOf, BlockType } from "./blocks";

export const createId = () => crypto.randomUUID();

export function createParagraph(text = ""): BlockOf<"paragraph"> {
  return { id: createId(), type: "paragraph", text };
}

export function createBlock(type: BlockType): Block {
  const id = createId();

  switch (type) {
    case "heading":
      return { id, type, level: 2, text: "" };
    case "paragraph":
      return { id, type, text: "" };
    case "list":
      return { id, type, ordered: false, items: [""] };
    case "quote":
      return { id, type, text: "", cite: "" };
    case "callout":
      return { id, type, tone: "info", title: "", text: "" };
    case "code":
      return { id, type, language: "plaintext", filename: "", code: "" };
    case "image":
      return {
        id,
        type,
        url: "",
        publicId: "",
        width: 0,
        height: 0,
        alt: "",
        caption: "",
      };
    case "gallery":
      return { id, type, columns: 2, images: [] };
    case "video":
      return { id, type, url: "", caption: "" };
    case "table":
      return {
        id,
        type,
        header: true,
        rows: [
          ["", ""],
          ["", ""],
        ],
      };
    case "divider":
      return { id, type };
    case "faq":
      return { id, type, items: [{ question: "", answer: "" }] };
    case "cta":
      return { id, type, title: "", text: "", label: "", url: "" };
  }
}

export function cloneBlock(block: Block): Block {
  return { ...structuredClone(block), id: createId() };
}
