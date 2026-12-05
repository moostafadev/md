import { Suspense } from "react";

import { Card } from "@/components/custom/card";
import { PageHeading } from "@/features/client/PageHeading";
import {
  getPublicCategoryCounts,
  getPublicPostsPage,
} from "@/server/blog/listing";
import { getT } from "@/shared/i18n/dictionaries";

import { BlogJsonLd } from "./components/BlogJsonLd";
import { BlogSection } from "./components/BlogSection";
import { CategorySections } from "./components/CategorySections";
import { MostReadSection } from "./components/MostReadSection";
import { PostGrid } from "./components/PostGrid";
import { SectionNav } from "./components/SectionNav";
import { LATEST_COUNT, SECTION_IDS } from "./constants";
import { getBlogPageLabels } from "./content";
import { getCategorySectionId } from "./lib";
import type { BlogPageProps } from "./types";

export async function BlogPage({ locale }: BlogPageProps) {
  const t = getT(locale);
  const labels = getBlogPageLabels(locale);

  const [latest, categories] = await Promise.all([
    getPublicPostsPage(locale, {
      categorySlug: null,
      offset: 0,
      limit: LATEST_COUNT,
    }),
    getPublicCategoryCounts(locale),
  ]);

  const hasPosts = latest.posts.length > 0;

  const navItems = categories.map((category) => ({
    id: getCategorySectionId(category.id),
    label: category.title,
  }));

  return (
    <div className="flex flex-1 flex-col">
      {hasPosts && navItems.length > 0 && (
        <SectionNav items={navItems} label={labels.sectionsNavLabel} />
      )}

      <main className="container flex flex-1 flex-col gap-6 py-6 md:gap-8 md:py-8">
        <BlogJsonLd locale={locale} posts={latest.posts} />

        <PageHeading
          eyebrow={t.blog.eyebrow}
          title={t.blog.title}
          description={t.blog.description}
        />

        {hasPosts ? (
          <div className="flex flex-col gap-10 md:gap-14">
            <BlogSection
              id={SECTION_IDS.latest}
              eyebrow={labels.latestEyebrow}
              title={labels.latestTitle}
              description={labels.latestDescription}
            >
              <PostGrid posts={latest.posts} locale={locale} eager />
            </BlogSection>

            <Suspense fallback={null}>
              <MostReadSection locale={locale} labels={labels} />
            </Suspense>

            <Suspense fallback={null}>
              <CategorySections
                locale={locale}
                categories={categories}
                labels={labels}
              />
            </Suspense>
          </div>
        ) : (
          <Card className="flex flex-col items-start gap-3 p-4 md:p-5">
            <h2 className="text-xl font-semibold">{t.blog.emptyTitle}</h2>
            <p className="max-w-2xl leading-8 text-muted-foreground">
              {t.blog.emptyDescription}
            </p>
          </Card>
        )}
      </main>
    </div>
  );
}
