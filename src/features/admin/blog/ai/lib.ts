import type { UseFormSetValue } from "react-hook-form";

import type {
  GeneratedArticle,
  ImageSuggestion,
  SeoSuggestion,
} from "@/server/ai/types";
import type { Block } from "@/shared/blog/blocks";
import { createId } from "@/shared/blog/factory";

import type { BlocksState } from "../builder/hooks/useBlocks";
import type { PostFormValues } from "../types";
import { ARTICLE_FIELDS, SEO_FIELDS, SET_VALUE_OPTIONS } from "./constants";

export function applyArticle(
  article: GeneratedArticle,
  setValue: UseFormSetValue<PostFormValues>,
  blocksAr: BlocksState,
  blocksEn: BlocksState,
) {
  for (const field of ARTICLE_FIELDS) {
    if (article[field]) setValue(field, article[field], SET_VALUE_OPTIONS);
  }

  setValue("categoryId", article.categoryId, SET_VALUE_OPTIONS);
  setValue("tagIds", article.tagIds, SET_VALUE_OPTIONS);

  blocksAr.replaceAll(article.contentAr);
  blocksEn.replaceAll(article.contentEn);
}

export function applySeo(
  seo: SeoSuggestion,
  setValue: UseFormSetValue<PostFormValues>,
) {
  for (const field of SEO_FIELDS) {
    if (seo[field]) setValue(field, seo[field], SET_VALUE_OPTIONS);
  }
}

export function insertImagePlaceholders(
  blocks: Block[],
  suggestions: ImageSuggestion[],
): Block[] {
  return blocks.flatMap((block, index) => {
    const placeholders: Block[] = suggestions
      .filter((suggestion) => suggestion.afterIndex === index)
      .map((suggestion) => ({
        id: createId(),
        type: "image",
        url: "",
        publicId: "",
        width: 0,
        height: 0,
        alt: suggestion.alt,
        caption: suggestion.caption,
      }));

    return [block, ...placeholders];
  });
}
