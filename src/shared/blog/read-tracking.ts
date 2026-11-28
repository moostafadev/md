import { z } from "zod";

export const READ_TRACK_ENDPOINT = "/api/blog/read";

export const READ_MIN_SECONDS = 5;

export const READ_MAX_SECONDS = 900;

export const readEventSchema = z.object({
  postId: z.string().regex(/^[a-f\d]{24}$/i),
  seconds: z.number().int().min(READ_MIN_SECONDS).max(READ_MAX_SECONDS),
});

export type ReadEvent = z.infer<typeof readEventSchema>;
