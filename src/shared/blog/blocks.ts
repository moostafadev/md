import { z } from "zod";

import { isHttpUrl } from "@/shared/projects/url";

import { BLOG_LIMITS, CALLOUT_TONES } from "./constants";
import { isSafeHref } from "./inline";

const id = z.string().min(1).max(64);
const text = z.string().max(BLOG_LIMITS.text.max);

const href = z
  .string()
  .trim()
  .max(BLOG_LIMITS.url.max)
  .refine((value) => value === "" || isSafeHref(value));

const mediaUrl = z
  .string()
  .trim()
  .max(BLOG_LIMITS.url.max)
  .refine((value) => value === "" || isHttpUrl(value));

export const imageAssetSchema = z.object({
  url: mediaUrl,
  publicId: z.string().max(200),
  width: z.number().int().min(0).max(20000),
  height: z.number().int().min(0).max(20000),
  alt: z.string().max(200),
});

const heading = z.object({
  id,
  type: z.literal("heading"),
  level: z.union([z.literal(2), z.literal(3), z.literal(4)]),
  text: z.string().max(200),
});

const paragraph = z.object({
  id,
  type: z.literal("paragraph"),
  text,
});

const list = z.object({
  id,
  type: z.literal("list"),
  ordered: z.boolean(),
  items: z.array(z.string().max(1000)).max(BLOG_LIMITS.list.items),
});

const quote = z.object({
  id,
  type: z.literal("quote"),
  text,
  cite: z.string().max(200),
});

const callout = z.object({
  id,
  type: z.literal("callout"),
  tone: z.enum(CALLOUT_TONES),
  title: z.string().max(120),
  text,
});

const code = z.object({
  id,
  type: z.literal("code"),
  language: z.string().max(30),
  filename: z.string().max(100),
  code: z.string().max(BLOG_LIMITS.code.max),
});

const image = imageAssetSchema.extend({
  id,
  type: z.literal("image"),
  caption: z.string().max(300),
});

const gallery = z.object({
  id,
  type: z.literal("gallery"),
  columns: z.union([z.literal(2), z.literal(3)]),
  images: z.array(imageAssetSchema).max(BLOG_LIMITS.gallery.images),
});

const video = z.object({
  id,
  type: z.literal("video"),
  url: z.string().trim().max(BLOG_LIMITS.url.max),
  caption: z.string().max(300),
});

const table = z.object({
  id,
  type: z.literal("table"),
  header: z.boolean(),
  rows: z
    .array(z.array(z.string().max(500)).max(BLOG_LIMITS.table.cols))
    .max(BLOG_LIMITS.table.rows),
});

const divider = z.object({
  id,
  type: z.literal("divider"),
});

const faq = z.object({
  id,
  type: z.literal("faq"),
  items: z
    .array(
      z.object({
        question: z.string().max(300),
        answer: z.string().max(2000),
      }),
    )
    .max(BLOG_LIMITS.faq.items),
});

const cta = z.object({
  id,
  type: z.literal("cta"),
  title: z.string().max(150),
  text: z.string().max(400),
  label: z.string().max(60),
  url: href,
});

export const blockSchema = z.discriminatedUnion("type", [
  heading,
  paragraph,
  list,
  quote,
  callout,
  code,
  image,
  gallery,
  video,
  table,
  divider,
  faq,
  cta,
]);

export const blocksSchema = z.array(blockSchema).max(BLOG_LIMITS.blocks.max);

export type Block = z.infer<typeof blockSchema>;

export type BlockType = Block["type"];

export type BlockOf<T extends BlockType> = Extract<Block, { type: T }>;

export type ImageAsset = z.infer<typeof imageAssetSchema>;
