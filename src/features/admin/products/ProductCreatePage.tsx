import { PageHeading } from "@/features/client/PageHeading";

import { ProductForm } from "./components/ProductForm";
import { PRODUCTS_CONTENT } from "./content";

export function ProductCreatePage() {
  const content = PRODUCTS_CONTENT.form;

  return (
    <main className="flex flex-1 flex-col gap-3 md:gap-4">
      <PageHeading
        eyebrow={content.createEyebrow}
        title={content.createTitle}
        description={content.createDescription}
      />
      <ProductForm />
    </main>
  );
}
