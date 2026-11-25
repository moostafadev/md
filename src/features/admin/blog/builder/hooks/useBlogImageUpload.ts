"use client";

import { useCallback, useState } from "react";

import type { ImageAsset } from "@/shared/blog/blocks";
import { validateImageFile } from "@/shared/images/validate";

import { uploadBlogImageAction } from "../../actions";
import { BLOG_CONTENT } from "../../content";

export function useBlogImageUpload() {
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string>();

  const upload = useCallback(async (file: File): Promise<ImageAsset | null> => {
    const errors = BLOG_CONTENT.errors;
    const problem = validateImageFile(file);

    if (problem) {
      setError(problem === "type" ? errors.imageType : errors.imageSize);

      return null;
    }

    setError(undefined);
    setPending(true);

    try {
      const data = new FormData();

      data.set("image", file);

      const result = await uploadBlogImageAction(data);

      if (!result.ok) {
        setError(result.message);

        return null;
      }

      return result.image;
    } catch {
      setError(errors.saveFailed);

      return null;
    } finally {
      setPending(false);
    }
  }, []);

  return { upload, pending, error };
}
