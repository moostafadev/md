import { Reveal } from "@/components/custom/reveal";
import { PageHeading } from "@/features/client/PageHeading";
import { getT } from "@/shared/i18n/dictionaries";

import { ContactWizard } from "./components/ContactWizard";
import { getWizardProps } from "./data";
import type { ContactPageProps } from "./types";

export async function ContactPage({ locale }: ContactPageProps) {
  const t = getT(locale);
  const wizardProps = await getWizardProps(locale);

  return (
    <main className="container flex flex-1 flex-col gap-4 py-6 md:gap-6 md:py-8">
      <PageHeading
        eyebrow={t.contact.eyebrow}
        title={t.contact.title}
        description={t.contact.description}
      />

      <Reveal immediate delay={0.12}>
        <ContactWizard {...wizardProps} />
      </Reveal>
    </main>
  );
}
