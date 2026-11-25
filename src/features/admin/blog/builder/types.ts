import type { Block, BlockOf, BlockType } from "@/shared/blog/blocks";
import type { Locale } from "@/shared/i18n/config";

import type { BLOG_CONTENT } from "../content";
import type { BlocksState, FocusPosition } from "./hooks/useBlocks";

export type { FocusPosition };

export type BuilderLabels = typeof BLOG_CONTENT.builder;

export type BuilderView = "edit" | "preview";

export type ParagraphKeys = {
  onSplit: (before: string, after: string) => void;
  onSlash: () => void;
  onRemoveEmpty: () => void;
  onPasteMarkdown: (text: string) => boolean;
};

export type BlockEditorProps<T extends BlockType> = {
  block: BlockOf<T>;
  onChange: (block: BlockOf<T>) => void;
  dir: "ltr" | "rtl";
  labels: BuilderLabels;
};

export type BlockBodyProps = {
  block: Block;
  onChange: (block: Block) => void;
  dir: "ltr" | "rtl";
  labels: BuilderLabels;
  focus?: FocusPosition | null;
  paragraphKeys?: ParagraphKeys;
};

export type BlockCardProps = {
  block: Block;
  index: number;
  total: number;
  dir: "ltr" | "rtl";
  labels: BuilderLabels;
  focus: FocusPosition | null;
  paragraphKeys: ParagraphKeys;
  onChange: (block: Block) => void;
  onMove: (toIndex: number) => void;
  onDuplicate: () => void;
  onRemove: () => void;
};

export type BlockPickerProps = {
  labels: BuilderLabels;
  onPick: (type: BlockType) => void;
};

export type BlockInserterProps = {
  labels: BuilderLabels;
  onAdd: (type: BlockType) => void;
  defaultOpen?: boolean;
};

export type SlashMenuProps = {
  labels: BuilderLabels;
  onPick: (type: BlockType) => void;
  onClose: () => void;
};

export type TemplatePickerProps = {
  locale: Locale;
  onPick: (blocks: Block[]) => void;
};

export type MarkdownImportProps = {
  onImport: (blocks: Block[]) => void;
};

export type BlockPreviewProps = {
  blocks: Block[];
  locale: Locale;
};

export type ContentBuilderProps = {
  locale: Locale;
  state: BlocksState;
};
