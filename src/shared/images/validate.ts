import { IMAGE_MAX_BYTES, IMAGE_MIME_TYPES } from "./constants";

export type ImageProblem = "type" | "size";

export function validateImageFile(file: File): ImageProblem | null {
  if (!(IMAGE_MIME_TYPES as readonly string[]).includes(file.type)) {
    return "type";
  }

  if (file.size > IMAGE_MAX_BYTES) return "size";

  return null;
}
