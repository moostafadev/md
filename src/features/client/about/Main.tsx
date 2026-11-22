import { Card } from "@/components/custom/card";
import { PageHeading } from "@/features/client/PageHeading";
import { getT } from "@/shared/i18n/dictionaries";
import type { AboutPageProps } from "./types";

export function AboutPage({ locale }: AboutPageProps) {
  const t = getT(locale);

  return (
    <main className="container flex flex-1 flex-col gap-4 py-6 md:gap-6 md:py-8">
      <PageHeading
        eyebrow={t.common.about}
        title={t.about.title}
        description={t.about.description}
      />

      <Card className="p-3 md:p-4">
        <p className="leading-8 text-muted-foreground">{t.about.description}</p>
      </Card>
    </main>
  );
}
