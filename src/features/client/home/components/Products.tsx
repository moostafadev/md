import { getT } from "@/shared/i18n/dictionaries";

import { PRODUCT_KEYS } from "../constants";
import type { HomePageProps } from "../types";
import { OfferingSection } from "./OfferingSection";

export function Products({ locale }: HomePageProps) {
  const t = getT(locale);

  const items = PRODUCT_KEYS.map((key, index) => ({
    number: `0${index + 1}`,
    title: t.home[`product${key}Title` as const],
    description: t.home[`product${key}Description` as const],
  }));

  return (
    <OfferingSection
      id="products"
      eyebrow={t.home.productsEyebrow}
      title={t.home.productsTitle}
      description={t.home.productsDescription}
      items={items}
      gridClassName="md:grid-cols-2 xl:grid-cols-3"
      tone="default"
    />
  );
}
