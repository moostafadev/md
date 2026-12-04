import { getPublicServices } from "@/server/services/queries";
import { getT } from "@/shared/i18n/dictionaries";

import type { HomePageProps } from "../types";
import { OfferingSection } from "./OfferingSection";
import { ServicesJsonLd } from "./ServicesJsonLd";

export async function Services({ locale }: HomePageProps) {
  const t = getT(locale);
  const services = await getPublicServices(locale);

  if (services.length === 0) return null;

  const items = services.map((service, index) => ({
    number: String(index + 1).padStart(2, "0"),
    title: service.title,
    description: service.description,
    image: service.imageUrl ?? undefined,
  }));

  return (
    <>
      <ServicesJsonLd locale={locale} services={services} />

      <OfferingSection
        id="services"
        eyebrow={t.home.servicesEyebrow}
        title={t.home.servicesTitle}
        titleHighlight={locale === "ar" ? "رقمي" : "Digital"}
        description={t.home.servicesDescription}
        items={items}
        gridClassName="md:grid-cols-2 xl:grid-cols-3"
        tone="tinted"
      />
    </>
  );
}
