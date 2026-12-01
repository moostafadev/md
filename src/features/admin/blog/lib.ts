import type { COLOR } from "@/constants/types";
import type { AdminPostSummary } from "@/server/blog/types";
import type { Block } from "@/shared/blog/blocks";
import type { PostStatus } from "@/shared/blog/constants";

import { POSTER_IMAGE_FIELDS, POST_TEXT_FIELDS } from "./constants";
import type { PosterImages } from "./poster";
import type { OptimisticAction, PostFormValues } from "./types";

export function toLocalInputValue(iso: string | null) {
  if (!iso) return "";

  const date = new Date(iso);
  const offset = date.getTimezoneOffset() * 60000;

  return new Date(date.getTime() - offset).toISOString().slice(0, 16);
}

function toIsoValue(local: string) {
  const date = new Date(local);

  return Number.isNaN(date.getTime()) ? "" : date.toISOString();
}

export function toPostFormData(
  values: PostFormValues,
  contentAr: Block[],
  contentEn: Block[],
  removeImage: boolean,
  posters: PosterImages | null = null,
) {
  const data = new FormData();

  for (const field of POST_TEXT_FIELDS) data.set(field, values[field]);

  data.set(
    "publishedAt",
    values.status === "SCHEDULED" ? toIsoValue(values.publishedAt) : "",
  );
  data.set("featured", String(values.featured));
  data.set("tagIds", JSON.stringify(values.tagIds));
  data.set("contentAr", JSON.stringify(contentAr));
  data.set("contentEn", JSON.stringify(contentEn));
  data.set("posterTemplate", values.posterTemplate);
  data.set("posterThemeColor", values.posterThemeColor);
  data.set("removeImage", String(removeImage));

  const file = values.cover?.[0];

  if (file) data.set("image", file);

  if (posters) {
    data.set(POSTER_IMAGE_FIELDS.ar, posters.ar, "poster-ar.png");
    data.set(POSTER_IMAGE_FIELDS.en, posters.en, "poster-en.png");
  }

  return data;
}

export function getStatusColor(status: PostStatus): COLOR {
  if (status === "PUBLISHED") return "SUCCESS";
  if (status === "SCHEDULED") return "WARNING";

  return "NEUTRAL";
}

export function applyPostChange(
  posts: AdminPostSummary[],
  change: OptimisticAction,
): AdminPostSummary[] {
  return posts.map((post) => {
    if (post.id !== change.id) return post;

    if (change.type === "feature")
      return { ...post, featured: change.featured };

    return { ...post, status: change.published ? "PUBLISHED" : "DRAFT" };
  });
}
