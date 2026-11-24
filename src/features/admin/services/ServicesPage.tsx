import Link from "next/link";
import { Plus } from "lucide-react";

import { getButtonClassName } from "@/components/custom/button";
import { Card } from "@/components/custom/card";
import { PageHeading } from "@/features/client/PageHeading";
import { getAdminServices } from "@/server/services/queries";

import { ServicesList } from "./components/ServicesList";
import { SERVICES_NEW_PATH } from "./constants";
import { SERVICES_CONTENT } from "./content";

export async function ServicesPage() {
  const content = SERVICES_CONTENT.list;
  const services = await getAdminServices();

  return (
    <main className="flex flex-1 flex-col gap-3 md:gap-4">
      <PageHeading
        eyebrow={content.eyebrow}
        title={content.title}
        description={content.description}
      />

      <div className="flex pb-1.5 pe-1.5">
        <Link
          href={SERVICES_NEW_PATH}
          className={getButtonClassName({
            color: "MAIN",
            shadow: true,
            className: "w-fit",
          })}
        >
          <Plus aria-hidden="true" className="size-4" />
          {content.add}
        </Link>
      </div>

      {services.length > 0 ? (
        <ServicesList services={services} />
      ) : (
        <Card className="flex flex-col items-start gap-3 p-4 md:p-5">
          <h2 className="text-xl font-semibold">{content.emptyTitle}</h2>
          <p className="max-w-2xl leading-8 text-muted-foreground">
            {content.emptyDescription}
          </p>
        </Card>
      )}
    </main>
  );
}
