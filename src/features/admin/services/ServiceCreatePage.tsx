import { PageHeading } from "@/features/client/PageHeading";

import { ServiceForm } from "./components/ServiceForm";
import { SERVICES_CONTENT } from "./content";

export function ServiceCreatePage() {
  const content = SERVICES_CONTENT.form;

  return (
    <main className="flex flex-1 flex-col gap-3 md:gap-4">
      <PageHeading
        eyebrow={content.createEyebrow}
        title={content.createTitle}
        description={content.createDescription}
      />

      <ServiceForm />
    </main>
  );
}
