import { deleteImage } from "@/server/cloudinary/upload";
import type { Block } from "@/shared/blog/blocks";

export function collectImageIds(blocks: Block[]) {
  return blocks.flatMap((block) => {
    if (block.type === "image") return block.publicId ? [block.publicId] : [];

    if (block.type === "gallery") {
      return block.images.flatMap((image) =>
        image.publicId ? [image.publicId] : [],
      );
    }

    return [];
  });
}

export async function deleteImages(publicIds: string[]) {
  await Promise.all(publicIds.map((publicId) => deleteImage(publicId)));
}
