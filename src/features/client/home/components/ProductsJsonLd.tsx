import { JsonLd } from "@/components/custom/json-ld";
import { getT } from "@/shared/i18n/dictionaries";

import type { Locale } from "@/shared/i18n/config";
import type { PublicProduct } from "@/server/products/types";

type ProductsJsonLdProps = {
  locale: Locale;
  products: PublicProduct[];
};

export function ProductsJsonLd({ locale, products }: ProductsJsonLdProps) {
  const t = getT(locale);
  const data = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: products.map((product, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: {
        "@type": "Product",
        name: product.title,
        alternateName: product.seoTitle ?? undefined,
        description: product.seoDescription ?? product.description,
        keywords: product.keywords ?? undefined,
        image: product.images.map((image) => image.url),
        url: product.previewUrl ?? undefined,
        inLanguage: locale,
        brand: {
          "@type": "Brand",
          name: t.common.copyrightName,
        },
      },
    })),
  };

  return <JsonLd data={data} />;
}
