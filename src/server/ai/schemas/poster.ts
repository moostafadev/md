import { z } from "zod";

export const posterOutputSchema = z.object({
  posterTitleAr: z.string().trim().min(5).max(100),
  posterTitleEn: z.string().trim().min(5).max(100),
  posterTextAr: z.string().trim().min(10).max(240),
  posterTextEn: z.string().trim().min(10).max(240),
});

export type PosterSuggestion = z.infer<typeof posterOutputSchema>;
