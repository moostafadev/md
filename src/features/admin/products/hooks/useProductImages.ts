"use client";

import { useCallback, useEffect, useRef, useState } from "react";

import { validateImageFile } from "@/shared/images/validate";
import { PRODUCT_LIMITS } from "@/shared/products/constants";

import type { ProductImageDraft, ProductImagesProblem } from "../types";

function releasePreview(draft: ProductImageDraft) {
  if (draft.file) URL.revokeObjectURL(draft.previewUrl);
}

export function useProductImages(
  initialImages: ProductImageDraft[],
  initialMainKey: string,
) {
  const [images, setImages] = useState(initialImages);
  const [selectedKey, setSelectedKey] = useState(initialMainKey);
  const latest = useRef(images);

  useEffect(() => {
    latest.current = images;
  }, [images]);

  useEffect(() => () => latest.current.forEach(releasePreview), []);

  const mainKey = images.some((image) => image.key === selectedKey)
    ? selectedKey
    : (images[0]?.key ?? "");

  const add = useCallback(
    (files: File[]): ProductImagesProblem | null => {
      for (const file of files) {
        const problem = validateImageFile(file);

        if (problem) return problem;
      }

      if (images.length + files.length > PRODUCT_LIMITS.images.max) {
        return "limit";
      }

      setImages((current) => [
        ...current,
        ...files.map((file) => ({
          key: crypto.randomUUID(),
          previewUrl: URL.createObjectURL(file),
          file,
        })),
      ]);

      return null;
    },
    [images.length],
  );

  const remove = useCallback((key: string) => {
    setImages((current) => {
      current.filter((image) => image.key === key).forEach(releasePreview);

      return current.filter((image) => image.key !== key);
    });
  }, []);

  return { images, mainKey, add, remove, selectMain: setSelectedKey };
}
