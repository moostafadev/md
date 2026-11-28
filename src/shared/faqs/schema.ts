import { z } from "zod";

import { FAQ_LIMITS } from "./constants";

const question = z
  .string()
  .trim()
  .min(FAQ_LIMITS.question.min)
  .max(FAQ_LIMITS.question.max);

const answer = z
  .string()
  .trim()
  .min(FAQ_LIMITS.answer.min)
  .max(FAQ_LIMITS.answer.max);

const category = z
  .string()
  .trim()
  .max(FAQ_LIMITS.category.max)
  .refine(
    (value) => value.length === 0 || value.length >= FAQ_LIMITS.category.min,
  )
  .transform((value) => value || null);

export const faqSchema = z.object({
  questionAr: question,
  questionEn: question,
  answerAr: answer,
  answerEn: answer,
  categoryAr: category,
  categoryEn: category,
  active: z.boolean(),
});

export type FaqInput = z.infer<typeof faqSchema>;
