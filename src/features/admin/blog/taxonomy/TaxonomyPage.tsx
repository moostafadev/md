import Link from "next/link";
import { Plus } from "lucide-react";

import { getButtonClassName } from "@/components/custom/button";
import { Card } from "@/components/custom/card";
import { PageHeading } from "@/features/client/PageHeading";
import { getAdminTerms } from "@/server/blog/queries";

import { BlogTabs } from "../components/BlogTabs";
import { BLOG_CONTENT } from "../content";
import type { TaxonomyPageProps } from "../types";
import { TermItem } from "./components/TermItem";
import { getTermNewPath } from "./constants";

export async function TaxonomyPage({ kind }: TaxonomyPageProps) {
  const content = BLOG_CONTENT.taxonomy[kind];
  const terms = await getAdminTerms(kind);

  return (
    <main className="flex flex-1 flex-col gap-3 md:gap-4">
      <PageHeading
        eyebrow={BLOG_CONTENT.tabs.label}
        title={content.title}
        description={content.description}
      />

      <BlogTabs />

      <div className="flex pb-1.5 pe-1.5">
        <Link
          href={getTermNewPath(kind)}
          className={getButtonClassName({
            color: "MAIN",
            shadow: true,
            className: "w-fit",
          })}
        >
          <Plus aria-hidden="true" className="size-4" />
          {content.createLabel}
        </Link>
      </div>

      {terms.length > 0 ? (
        <ul className="flex flex-col gap-3 md:gap-4">
          {terms.map((term) => (
            <li key={term.id}>
              <TermItem term={term} />
            </li>
          ))}
        </ul>
      ) : (
        <Card className="flex flex-col items-start gap-3 p-3 md:p-4">
          <h2 className="text-xl font-semibold">{content.empty.title}</h2>
          <p className="max-w-2xl leading-8 text-muted-foreground">
            {content.empty.description}
          </p>
        </Card>
      )}
    </main>
  );
}
