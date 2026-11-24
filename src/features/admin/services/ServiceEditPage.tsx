import { notFound } from "next/navigation";

import { PageHeading } from "@/features/client/PageHeading";
import { getAdminService } from "@/server/services/queries";

import { ServiceForm } from "./components/ServiceForm";
import { SERVICES_CONTENT } from "./content";
import type { ServiceEditPageProps } from "./types";

export async function ServiceEditPage({ id }: ServiceEditPageProps) {
  const service = await getAdminService(id);

  if (!service) notFound();

  const content = SERVICES_CONTENT.form;

  return (
    <main className="flex flex-1 flex-col gap-3 md:gap-4">
      <PageHeading
        eyebrow={content.editEyebrow}
        title={content.editTitle}
        description={content.editDescription}
      />

      <ServiceForm key={service.id} service={service} />
    </main>
  );
}
