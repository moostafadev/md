import { getAdminTerms } from "@/server/blog/queries";
import type { AdminTerm } from "@/server/blog/types";
import { AI_LIMITS } from "@/shared/ai/constants";

export type TermOption = {
  id: string;
  ar: string;
  en: string;
};

const toOption = (term: AdminTerm): TermOption => ({
  id: term.id,
  ar: term.titleAr,
  en: term.titleEn,
});

export async function loadTerms() {
  const [categories, tags] = await Promise.all([
    getAdminTerms("CATEGORY"),
    getAdminTerms("TAG"),
  ]);

  return {
    categories: categories.filter((term) => term.active).map(toOption),
    tags: tags.filter((term) => term.active).map(toOption),
  };
}

export function pickCategory(id: string, categories: TermOption[]) {
  return categories.some((category) => category.id === id) ? id : "";
}

export function pickTags(ids: string[], tags: TermOption[]) {
  const known = new Set(tags.map((tag) => tag.id));

  return [...new Set(ids.filter((id) => known.has(id)))].slice(
    0,
    AI_LIMITS.suggestions.tags,
  );
}
