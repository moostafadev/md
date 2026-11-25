import type { TermKind } from "@/shared/blog/constants";

import { BLOG_CATEGORIES_PATH, BLOG_TAGS_PATH } from "../constants";

export const TAXONOMY_PATHS: Record<TermKind, string> = {
  CATEGORY: BLOG_CATEGORIES_PATH,
  TAG: BLOG_TAGS_PATH,
};

export const getTermNewPath = (kind: TermKind) => `${TAXONOMY_PATHS[kind]}/new`;

export const getTermEditPath = (kind: TermKind, id: string) =>
  `${TAXONOMY_PATHS[kind]}/${id}/edit`;
