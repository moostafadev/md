import { deleteImage, uploadImage } from "@/server/cloudinary/upload";
import { NEW_PRODUCT_IMAGE_PREFIX } from "@/shared/products/constants";

import { PRODUCTS_IMAGE_FOLDER } from "./constants";
import type { ProductImageRecord } from "./types";

export async function deleteImages(publicIds: string[]) {
  await Promise.all(publicIds.map((publicId) => deleteImage(publicId)));
}

export async function uploadImages(
  files: File[],
): Promise<ProductImageRecord[]> {
  const results = await Promise.allSettled(
    files.map((file) => uploadImage(file, PRODUCTS_IMAGE_FOLDER)),
  );

  const uploaded = results.flatMap((result) =>
    result.status === "fulfilled"
      ? [
          {
            url: result.value.url,
            publicId: result.value.publicId,
            isMain: false,
          },
        ]
      : [],
  );

  if (uploaded.length !== files.length) {
    await deleteImages(uploaded.map((image) => image.publicId));

    throw new Error("Image upload failed");
  }

  return uploaded;
}

export function buildImages(
  kept: ProductImageRecord[],
  uploaded: ProductImageRecord[],
  main: string,
): ProductImageRecord[] {
  const all = [...kept, ...uploaded];

  if (all.length === 0) return [];

  const mainId = main.startsWith(NEW_PRODUCT_IMAGE_PREFIX)
    ? uploaded[Number(main.slice(NEW_PRODUCT_IMAGE_PREFIX.length))]?.publicId
    : main;

  const target = all.find((image) => image.publicId === mainId) ?? all[0];

  return [
    { ...target, isMain: true },
    ...all
      .filter((image) => image !== target)
      .map((image) => ({ ...image, isMain: false })),
  ];
}
