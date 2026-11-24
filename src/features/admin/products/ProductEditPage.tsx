import { notFound } from "next/navigation";

import { PageHeading } from "@/features/client/PageHeading";
import { getAdminProduct } from "@/server/products/queries";

import { ProductForm } from "./components/ProductForm";
import { PRODUCTS_CONTENT } from "./content";
import type { ProductEditPageProps } from "./types";

export async function ProductEditPage({ id }: ProductEditPageProps) {
  const product = await getAdminProduct(id);

  if (!product) notFound();

  const content = PRODUCTS_CONTENT.form;

  return (
    <main className="flex flex-1 flex-col gap-3 md:gap-4">
      <PageHeading
        eyebrow={content.editEyebrow}
        title={content.editTitle}
        description={content.editDescription}
      />
      <ProductForm key={product.id} product={product} />
    </main>
  );
}
