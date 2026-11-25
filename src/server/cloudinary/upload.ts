import { getCloudinary } from "./client";

export type UploadedImage = {
  url: string;
  publicId: string;
  width: number;
  height: number;
};

export async function uploadImage(
  file: File,
  folder: string,
): Promise<UploadedImage> {
  const buffer = Buffer.from(await file.arrayBuffer());
  const cloudinary = getCloudinary();

  return new Promise((resolve, reject) => {
    cloudinary.uploader
      .upload_stream(
        {
          folder,
          resource_type: "image",
          transformation: [{ width: 1600, height: 1600, crop: "limit" }],
        },
        (error, result) => {
          if (error || !result) {
            reject(error ?? new Error("Image upload failed"));
            return;
          }

          resolve({
            url: result.secure_url,
            publicId: result.public_id,
            width: result.width,
            height: result.height,
          });
        },
      )
      .end(buffer);
  });
}

export async function deleteImage(publicId: string) {
  await getCloudinary()
    .uploader.destroy(publicId, { resource_type: "image" })
    .catch(() => undefined);
}