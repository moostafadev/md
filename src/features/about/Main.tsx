import { Card } from "@/components/custom/card";
import { PageHeading } from "@/components/custom/PageHeading";
import { getT } from "@/shared/i18n/dictionaries";
import type { AboutPageProps } from "./types";

export function AboutPage({ locale }: AboutPageProps) {
  const t = getT(locale);

  return (
    <main className="container flex flex-1 flex-col gap-10 py-12 md:gap-14 md:py-20">
      <PageHeading
        eyebrow={t.common.about}
        title={t.about.title}
        description={t.about.description}
        breadcrumbs={[{ label: t.common.about }]}
      />

      <Card className="max-w-3xl p-6 md:p-10">
        <p className="leading-8 text-muted-foreground">
          {t.about.description}
        </p>
      </Card>
    </main>
  );
}
