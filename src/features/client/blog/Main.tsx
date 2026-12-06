import { Suspense } from "react";

import { Card } from "@/components/custom/card";
import { PageHeading } from "@/features/client/PageHeading";
import { getBlogHero, getPublicCategoryCounts } from "@/server/blog/listing";
import { getT } from "@/shared/i18n/dictionaries";

import { BlogHero } from "./components/BlogHero";
import { BlogJsonLd } from "./components/BlogJsonLd";
import { CategorySections } from "./components/CategorySections";
import { MostReadSection } from "./components/MostReadSection";
import { SectionNav } from "./components/SectionNav";
import { HERO_LATEST_COUNT, SECTION_IDS } from "./constants";
import { getBlogPageLabels } from "./content";
import { getCategorySectionId } from "./lib";
import type { BlogPageProps } from "./types";

export async function BlogPage({ locale }: BlogPageProps) {
  const t = getT(locale);
  const labels = getBlogPageLabels(locale);

  const [{ featured, latest }, categories] = await Promise.all([
    getBlogHero(locale, HERO_LATEST_COUNT),
    getPublicCategoryCounts(locale),
  ]);

  const navItems = [
    { id: SECTION_IDS.latest, label: labels.latestTitle },
    { id: SECTION_IDS.mostRead, label: labels.mostReadTitle },
    ...categories.map((category) => ({
      id: getCategorySectionId(category.id),
      label: category.title,
    })),
  ];

  return (
    <main className="flex flex-1 flex-col">
      <div className="container flex flex-col gap-6 py-6 md:gap-8 md:py-8">
        <PageHeading
          eyebrow={t.blog.eyebrow}
          title={t.blog.title}
          description={t.blog.description}
        />

        {featured ? (
          <>
            <BlogJsonLd locale={locale} posts={[featured, ...latest]} />

            <BlogHero
              featured={featured}
              latest={latest}
              locale={locale}
              labels={labels}
            />
          </>
        ) : (
          <Card className="flex flex-col items-start gap-3 p-4 md:p-5">
            <h2 className="text-xl font-semibold">{t.blog.emptyTitle}</h2>
            <p className="max-w-2xl leading-8 text-muted-foreground">
              {t.blog.emptyDescription}
            </p>
          </Card>
        )}
      </div>

      {featured && (
        <>
          <SectionNav items={navItems} label={labels.sectionsNavLabel} />

          <div className="container flex flex-col gap-10 py-8 md:gap-14 md:py-12">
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
        </>
      )}
    </main>
  );
}
