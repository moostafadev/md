import type { Ref } from "react";

import type { PublicFaq } from "@/server/faqs/types";
import type { Locale } from "@/shared/i18n/config";

export type FaqChatLabels = {
  launcher: string;
  title: string;
  subtitle: string;
  close: string;
  restart: string;
  log: string;
  greeting: string;
  botLabel: string;
  youLabel: string;
  typing: string;
  categoriesLabel: string;
  allCategories: string;
  questionsLabel: string;
  allAnswered: string;
  loading: string;
  loadFailed: string;
  retry: string;
  empty: string;
  notFound: string;
  notFoundReply: string;
  contactCta: string;
};

export type ChatMessage = {
  id: string;
  role: "bot" | "user";
  text: string;
  faqId?: string;
  action?: "contact";
};

export type MessageDraft = Omit<ChatMessage, "id">;

export type FaqChatStatus = "loading" | "ready" | "error";

export type FaqChatProps = {
  locale: Locale;
};

export type UseFaqChatOptions = {
  locale: Locale;
  labels: FaqChatLabels;
};

export type ChatPanelProps = {
  locale: Locale;
  open: boolean;
  onClose: () => void;
};

export type ChatLauncherProps = {
  open: boolean;
  label: string;
  attention: boolean;
  buttonRef: Ref<HTMLButtonElement>;
  onToggle: () => void;
  onPreload: () => void;
};

export type ChatBackdropProps = {
  open: boolean;
  onClose: () => void;
};

export type BotAvatarProps = {
  className?: string;
  online?: boolean;
};

export type ChatHeaderProps = {
  labels: FaqChatLabels;
  onRestart: () => void;
  onClose: () => void;
};

export type MessageListProps = {
  messages: ChatMessage[];
  typing: boolean;
  labels: FaqChatLabels;
  onContact: () => void;
};

export type MessageBubbleProps = {
  message: ChatMessage;
  labels: FaqChatLabels;
  onContact: () => void;
};

export type TypingIndicatorProps = {
  label: string;
};

export type QuestionsSkeletonProps = {
  label: string;
};

export type CategoryFilterProps = {
  categories: string[];
  active: string | null;
  labels: FaqChatLabels;
  onSelect: (category: string | null) => void;
};

export type QuestionChipsProps = {
  questions: PublicFaq[];
  disabled: boolean;
  label: string;
  onAsk: (faq: PublicFaq) => void;
};

export type ChatFooterProps = {
  status: FaqChatStatus;
  labels: FaqChatLabels;
  hasFaqs: boolean;
  categories: string[];
  category: string | null;
  questions: PublicFaq[];
  typing: boolean;
  onSelectCategory: (category: string | null) => void;
  onAsk: (faq: PublicFaq) => void;
  onNotFound: () => void;
  onRetry: () => void;
};
