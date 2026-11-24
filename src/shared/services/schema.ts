import { z } from "zod";

import { SERVICE_LIMITS } from "./constants";

const title = z
  .string()
  .trim()
  .min(SERVICE_LIMITS.title.min)
  .max(SERVICE_LIMITS.title.max);

const description = z
  .string()
  .trim()
  .min(SERVICE_LIMITS.description.min)
  .max(SERVICE_LIMITS.description.max);

export const serviceSchema = z.object({
  titleAr: title,
  titleEn: title,
  descriptionAr: description,
  descriptionEn: description,
  active: z.boolean(),
});

export type ServiceInput = z.infer<typeof serviceSchema>;
