import type { GeneratedArticle } from "@/server/ai/types";
import type { Block } from "@/shared/blog/blocks";
import type { Locale } from "@/shared/i18n/config";

import type { BlocksState } from "../builder/hooks/useBlocks";
import type { PostFormOptions } from "../types";

export type AiResult<T> =
  | { ok: true; data: T }
  | { ok: false; message: string };

export type AiPanelProps = {
  locale: Locale;
  blocksAr: BlocksState;
  blocksEn: BlocksState;
  options: PostFormOptions;
  initialPrompt?: {
    topic: string;
    notes: string;
  };
};

export type AiTabProps = AiPanelProps;

export type PreviewActionsProps = {
  warning?: string;
  applyLabel: string;
  onApply: () => void;
  onReject: () => void;
};

export type ContentPreviewProps = {
  locale: Locale;
  title: string;
  excerpt: string;
  blocks: Block[];
};

export type ArticlePreviewProps = {
  article: GeneratedArticle;
  options: PostFormOptions;
};

export type TaskStatusProps = {
  pending: boolean;
  pendingLabel: string;
  error?: string;
};

export type RewriteBarProps = {
  text: string;
  locale: Locale;
  onAccept: (text: string) => void;
};
