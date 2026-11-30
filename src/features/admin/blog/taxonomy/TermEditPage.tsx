import { notFound } from "next/navigation";

import { PageHeading } from "@/features/client/PageHeading";
import { getAdminTerms } from "@/server/blog/queries";

import { BLOG_CONTENT } from "../content";
import { TermForm } from "./components/TermForm";
import type { TermEditPageProps } from "./types";

export async function TermEditPage({ kind, id }: TermEditPageProps) {
  const terms = await getAdminTerms(kind);
  const term = terms.find((item) => item.id === id);

  if (!term) notFound();

  const content = BLOG_CONTENT.taxonomy[kind];

  return (
    <main className="flex flex-1 flex-col gap-3 md:gap-4">
      <PageHeading
        eyebrow={BLOG_CONTENT.tabs.label}
        title={content.editTitle}
        description={content.description}
      />
      <TermForm key={term.id} kind={kind} term={term} />
    </main>
  );
}
