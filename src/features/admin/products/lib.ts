import type { AdminProduct } from "@/server/products/types";
import { NEW_PRODUCT_IMAGE_PREFIX } from "@/shared/products/constants";
import { isHttpUrl } from "@/shared/projects/url";

import { PRODUCT_TEXT_FIELDS } from "./constants";
import type {
  OptimisticAction,
  ProductFormValues,
  ProductImageDraft,
} from "./types";

export function getProductUrlRules(message: string) {
  return {
    validate: (value: unknown) => {
      const text = typeof value === "string" ? value.trim() : "";

      return text.length === 0 || isHttpUrl(text) || message;
    },
  };
}

export function toProductImageDrafts(images: AdminProduct["images"]) {
  const drafts: ProductImageDraft[] = images.map((image) => ({
    key: image.publicId,
    previewUrl: image.url,
    publicId: image.publicId,
  }));
  const main = images.find((image) => image.isMain) ?? images[0];

  return { drafts, mainKey: main?.publicId ?? "" };
}

export function toProductFormData(
  values: ProductFormValues,
  images: ProductImageDraft[],
  mainKey: string,
) {
  const data = new FormData();

  for (const field of PRODUCT_TEXT_FIELDS) data.set(field, values[field]);

  data.set("active", String(values.active));
  data.set("comingSoon", String(values.comingSoon));

  const files = images.flatMap((image) => (image.file ? [image.file] : []));
  const keepIds = images.flatMap((image) =>
    image.publicId ? [image.publicId] : [],
  );

  data.set("keepImages", JSON.stringify(keepIds));

  for (const file of files) data.append("images", file);

  const main = images.find((image) => image.key === mainKey) ?? images[0];

  if (main) {
    data.set(
      "mainImage",
      main.publicId ??
        `${NEW_PRODUCT_IMAGE_PREFIX}${main.file ? files.indexOf(main.file) : 0}`,
    );
  }

  return data;
}

export function applyProductOptimisticChange(
  products: AdminProduct[],
  change: OptimisticAction,
): AdminProduct[] {
  if (change.type === "toggle") {
    return products.map((product) =>
      product.id === change.id
        ? { ...product, active: change.active }
        : product,
    );
  }

  const next = [...products];
  const [moved] = next.splice(change.from, 1);

  if (!moved) return products;

  next.splice(change.to, 0, moved);

  return next;
}
