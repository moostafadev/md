import { Card } from "@/components/custom/card";
import { ButtonLink } from "@/components/custom/button";
import { PageHeading } from "@/features/client/PageHeading";
import { getT } from "@/shared/i18n/dictionaries";

import type { ContactPageProps } from "./types";

export function ContactPage({ locale }: ContactPageProps) {
  const t = getT(locale);

  return (
    <main className="container flex flex-1 flex-col gap-4 py-6 md:gap-6 md:py-8">
      <PageHeading
        eyebrow={t.contact.eyebrow}
        title={t.contact.title}
        description={t.contact.description}
      />

      <Card className="flex flex-col items-start gap-3 md:gap-4 p-3 md:p-4">
        <span className="size-2 bg-primary" aria-hidden="true" />
        <h2 className="text-2xl font-semibold">{t.contact.status}</h2>
        <p className="max-w-2xl leading-8 text-muted-foreground">
          {t.contact.statusDescription}
        </p>
        <ButtonLink
          href="/projects"
          color="MAIN"
          size="lg"
          shadow
          className="mb-1.5 me-1.5"
        >
          {t.contact.projectsLink}
        </ButtonLink>
      </Card>
    </main>
  );
}
