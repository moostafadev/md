"use client";

import { useEffect, useRef, useState } from "react";

import type { PublicFaq } from "@/server/faqs/types";

import { getFaqsAction, trackFaqClickAction } from "../actions";
import { FAQ_CHAT_TIMING } from "../constants";
import {
  createGreeting,
  createMessage,
  getCategories,
  getReplyDelay,
} from "../lib";
import type {
  ChatMessage,
  FaqChatStatus,
  MessageDraft,
  UseFaqChatOptions,
} from "../types";

export function useFaqChat({ locale, labels }: UseFaqChatOptions) {
  const [status, setStatus] = useState<FaqChatStatus>("loading");
  const [attempt, setAttempt] = useState(0);
  const [faqs, setFaqs] = useState<PublicFaq[]>([]);
  const [category, setCategory] = useState<string | null>(null);
  const [typing, setTyping] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>(() => [
    createGreeting(labels),
  ]);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const tracked = useRef(new Set<string>());

  useEffect(() => {
    let active = true;

    getFaqsAction(locale)
      .then((items) => {
        if (!active) return;

        setFaqs(items);
        setStatus("ready");
      })
      .catch(() => {
        if (active) setStatus("error");
      });

    return () => {
      active = false;
    };
  }, [locale, attempt]);

  useEffect(() => () => clearTimeout(timer.current), []);

  const push = (draft: MessageDraft) => {
    setMessages((current) => [...current, createMessage(draft)]);
  };

  const reply = (draft: MessageDraft, delay: number) => {
    setTyping(true);

    timer.current = setTimeout(() => {
      push(draft);
      setTyping(false);
    }, delay);
  };

  const ask = (faq: PublicFaq) => {
    if (typing) return;

    push({ role: "user", text: faq.question, faqId: faq.id });

    if (!tracked.current.has(faq.id)) {
      tracked.current.add(faq.id);
      trackFaqClickAction(faq.id).catch(() => undefined);
    }

    reply({ role: "bot", text: faq.answer }, getReplyDelay(faq.answer));
  };

  const askNotFound = () => {
    if (typing) return;

    push({ role: "user", text: labels.notFound });

    reply(
      { role: "bot", text: labels.notFoundReply, action: "contact" },
      FAQ_CHAT_TIMING.notFound,
    );
  };

  const restart = () => {
    clearTimeout(timer.current);
    setTyping(false);
    setCategory(null);
    setMessages([createGreeting(labels)]);
  };

  const retry = () => {
    setStatus("loading");
    setAttempt((current) => current + 1);
  };

  const askedIds = new Set(
    messages.flatMap((message) => (message.faqId ? [message.faqId] : [])),
  );

  const questions = faqs.filter(
    (faq) =>
      !askedIds.has(faq.id) && (category === null || faq.category === category),
  );

  return {
    status,
    messages,
    typing,
    category,
    categories: getCategories(faqs),
    questions,
    hasFaqs: faqs.length > 0,
    ask,
    askNotFound,
    restart,
    retry,
    selectCategory: setCategory,
  };
}
