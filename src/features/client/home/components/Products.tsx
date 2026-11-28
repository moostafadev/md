import { Package } from "lucide-react";

import { getPublicProducts } from "@/server/products/queries";
import { getT } from "@/shared/i18n/dictionaries";

import { getProductSoonContent } from "../content";
import type { HomePageProps } from "../types";
import { OfferingSection } from "./OfferingSection";
import { ProductsJsonLd } from "./ProductsJsonLd";

export async function Products({ locale }: HomePageProps) {
  const t = getT(locale);
  const soon = getProductSoonContent(locale);
  const products = await getPublicProducts(locale);

  if (products.length === 0) return null;

  const items = products.map((product, index) => ({
    number: String(index + 1).padStart(2, "0"),
    title: product.title,
    description: product.description,
    images: product.images.map((image) => image.url),
    previewUrl: product.comingSoon ? null : product.previewUrl,
    previewLabel: t.home.productPreview,
    soon: product.comingSoon,
    soonLabel: soon.label,
    soonNote: soon.note,
  }));

  return (
    <>
      <ProductsJsonLd
        locale={locale}
        products={products.filter((product) => !product.comingSoon)}
      />
      <OfferingSection
        id="products"
        eyebrow={t.home.productsEyebrow}
        title={t.home.productsTitle}
        description={t.home.productsDescription}
        items={items}
        gridClassName="md:grid-cols-2 xl:grid-cols-3"
        tone="default"
        placeholderIcon={Package}
      />
    </>
  );
}
