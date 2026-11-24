export const IMAGE_MAX_BYTES = 4 * 1024 * 1024;

export const IMAGE_MIME_TYPES = [
  "image/jpeg",
  "image/png",
  "image/webp",
] as const;

export const IMAGE_ACCEPT = IMAGE_MIME_TYPES.join(",");
