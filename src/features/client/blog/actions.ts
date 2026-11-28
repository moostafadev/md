"use server";

import { getPublicPostsPage } from "@/server/blog/listing";
import { isLocale } from "@/shared/i18n/config";
import type { Locale } from "@/shared/i18n/config";

import { BLOG_PAGE_SIZE, MAX_LOAD_OFFSET } from "./constants";
import type { LoadPostsResult } from "./types";

const SLUG_PATTERN = /^[^\s/\\]{1,120}$/;

const failure: LoadPostsResult = { ok: false };

export async function loadPostsAction(
  locale: Locale,
  categorySlug: string | null,
  offset: number,
): Promise<LoadPostsResult> {
  if (!isLocale(locale)) return failure;

  if (
    categorySlug !== null &&
    (typeof categorySlug !== "string" || !SLUG_PATTERN.test(categorySlug))
  ) {
    return failure;
  }

  if (!Number.isInteger(offset) || offset < 0 || offset > MAX_LOAD_OFFSET) {
    return failure;
  }

  try {
    const page = await getPublicPostsPage(locale, {
      categorySlug,
      offset,
      limit: BLOG_PAGE_SIZE,
    });

    return { ok: true, ...page };
  } catch {
    return failure;
  }
}
