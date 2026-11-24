import { JsonLd } from "@/components/custom/json-ld";
import { getT } from "@/shared/i18n/dictionaries";

import type { ServicesJsonLdProps } from "../types";

export function ServicesJsonLd({ locale, services }: ServicesJsonLdProps) {
  const t = getT(locale);

  const data = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: services.map((service, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: {
        "@type": "Service",
        name: service.title,
        alternateName: service.seoTitle ?? undefined,
        description: service.seoDescription ?? service.description,
        keywords: service.keywords ?? undefined,
        image: service.imageUrl ?? undefined,
        inLanguage: locale,
        provider: {
          "@type": "Person",
          name: t.common.copyrightName,
        },
      },
    })),
  };

  return <JsonLd data={data} />;
}
