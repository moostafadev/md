import { getT } from "@/shared/i18n/dictionaries";

import { SERVICE_KEYS } from "../constants";
import type { HomePageProps } from "../types";
import { OfferingSection } from "./OfferingSection";

export function Services({ locale }: HomePageProps) {
  const t = getT(locale);

  const items = SERVICE_KEYS.map((key, index) => ({
    number: `0${index + 1}`,
    title: t.home[`service${key}Title` as const],
    description: t.home[`service${key}Description` as const],
  }));

  return (
    <OfferingSection
      id="services"
      eyebrow={t.home.servicesEyebrow}
      title={t.home.servicesTitle}
      description={t.home.servicesDescription}
      items={items}
      gridClassName="md:grid-cols-2"
      tone="tinted"
    />
  );
}
