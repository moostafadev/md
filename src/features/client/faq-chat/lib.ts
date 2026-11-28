import type { PublicFaq } from "@/server/faqs/types";

import { FAQ_CHAT_TIMING } from "./constants";
import type { ChatMessage, FaqChatLabels, MessageDraft } from "./types";

let messageCounter = 0;

export function createMessage(draft: MessageDraft): ChatMessage {
  messageCounter += 1;

  return { id: `message-${messageCounter}`, ...draft };
}

export function createGreeting(labels: FaqChatLabels): ChatMessage {
  return { id: "greeting", role: "bot", text: labels.greeting };
}

export function getReplyDelay(answer: string) {
  const { min, max, base, perCharacter } = FAQ_CHAT_TIMING;

  return Math.min(max, Math.max(min, base + answer.length * perCharacter));
}

export function getCategories(faqs: PublicFaq[]) {
  return Array.from(
    new Set(faqs.flatMap((faq) => (faq.category ? [faq.category] : []))),
  );
}
