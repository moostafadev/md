import { PageHeading } from "@/features/client/PageHeading";

import { BLOG_CONTENT } from "../content";
import type { TaxonomyPageProps } from "../types";
import { TermForm } from "./components/TermForm";

export function TermCreatePage({ kind }: TaxonomyPageProps) {
  const content = BLOG_CONTENT.taxonomy[kind];

  return (
    <main className="flex flex-1 flex-col gap-3 md:gap-4">
      <PageHeading
        eyebrow={BLOG_CONTENT.tabs.label}
        title={content.createTitle}
        description={content.description}
      />
      <TermForm kind={kind} />
    </main>
  );
}
