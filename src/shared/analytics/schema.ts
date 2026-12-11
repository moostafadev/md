import { z } from "zod";

import { PAGE_VIEW_PATH_MAX, PAGE_VIEW_REFERRER_MAX } from "./constants";

export const pageViewSchema = z.object({
  path: z
    .string()
    .max(PAGE_VIEW_PATH_MAX)
    .regex(/^\/(ar|en)(\/[^?#]*)?$/),
  referrer: z.string().max(PAGE_VIEW_REFERRER_MAX).default(""),
});

export type PageViewEvent = z.infer<typeof pageViewSchema>;
