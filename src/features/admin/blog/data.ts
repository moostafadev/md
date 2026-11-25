import { getAdminTerms } from "@/server/blog/queries";

import type { PostFormOptions } from "./types";

export async function getPostFormOptions(): Promise<PostFormOptions> {
  const [categories, tags] = await Promise.all([
    getAdminTerms("CATEGORY"),
    getAdminTerms("TAG"),
  ]);

  const toOption = (term: { id: string; titleAr: string }) => ({
    value: term.id,
    label: term.titleAr,
  });

  return { categories: categories.map(toOption), tags: tags.map(toOption) };
}
