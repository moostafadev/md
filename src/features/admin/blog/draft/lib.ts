import type { Block } from "@/shared/blog/blocks";
import { DEFAULT_POSTER_THEME_COLOR } from "@/shared/blog/poster";

import type { PostFormValues } from "../types";
import { draftSchema } from "./schema";
import type { DraftValues, PostDraft } from "./schema";

export function toDraftValues(values: Partial<PostFormValues>): DraftValues {
  return {
    titleAr: values.titleAr ?? "",
    titleEn: values.titleEn ?? "",
    slugAr: values.slugAr ?? "",
    slugEn: values.slugEn ?? "",
    excerptAr: values.excerptAr ?? "",
    excerptEn: values.excerptEn ?? "",
    categoryId: values.categoryId ?? "",
    tagIds: (values.tagIds ?? []).filter((id) => typeof id === "string"),
    status: values.status ?? "DRAFT",
    publishedAt: values.publishedAt ?? "",
    featured: values.featured ?? false,
    seoTitleAr: values.seoTitleAr ?? "",
    seoTitleEn: values.seoTitleEn ?? "",
    seoDescriptionAr: values.seoDescriptionAr ?? "",
    seoDescriptionEn: values.seoDescriptionEn ?? "",
    keywordsAr: values.keywordsAr ?? "",
    keywordsEn: values.keywordsEn ?? "",
    posterTitleAr: values.posterTitleAr ?? "",
    posterTitleEn: values.posterTitleEn ?? "",
    posterTextAr: values.posterTextAr ?? "",
    posterTextEn: values.posterTextEn ?? "",
    posterTemplate: values.posterTemplate ?? "MINIMAL",
    posterThemeColor: values.posterThemeColor ?? DEFAULT_POSTER_THEME_COLOR,
  };
}

export function serializeDraft(
  values: DraftValues,
  contentAr: Block[],
  contentEn: Block[],
) {
  const draft: PostDraft = {
    savedAt: Date.now(),
    values,
    contentAr,
    contentEn,
  };

  return JSON.stringify(draft);
}

export function parseDraft(raw: string | null): PostDraft | null {
  if (!raw) return null;

  try {
    const parsed = draftSchema.safeParse(JSON.parse(raw));

    return parsed.success ? parsed.data : null;
  } catch {
    return null;
  }
}

export function formatDraftTime(timestamp: number) {
  return new Intl.DateTimeFormat("ar-EG", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(new Date(timestamp));
}
