import Link from "next/link";
import { Plus } from "lucide-react";

import { getButtonClassName } from "@/components/custom/button";
import { Card } from "@/components/custom/card";
import { PageHeading } from "@/features/client/PageHeading";
import { getAdminProducts } from "@/server/products/queries";

import { ProductsList } from "./components/ProductsList";
import { PRODUCTS_NEW_PATH } from "./constants";
import { PRODUCTS_CONTENT } from "./content";

export async function ProductsPage() {
  const content = PRODUCTS_CONTENT.list;
  const products = await getAdminProducts();

  return (
    <main className="flex flex-1 flex-col gap-3 md:gap-4">
      <PageHeading
        eyebrow={content.eyebrow}
        title={content.title}
        description={content.description}
      />
      <div className="flex pb-1.5 pe-1.5">
        <Link
          href={PRODUCTS_NEW_PATH}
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
      {products.length > 0 ? (
        <ProductsList products={products} />
      ) : (
        <Card className="flex flex-col items-start gap-3 p-3 md:p-4">
          <h2 className="text-xl font-semibold">{content.emptyTitle}</h2>
          <p className="max-w-2xl leading-8 text-muted-foreground">
            {content.emptyDescription}
          </p>
        </Card>
      )}
    </main>
  );
}
