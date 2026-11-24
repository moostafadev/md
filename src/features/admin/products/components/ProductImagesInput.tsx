"use client";

import { ImagePlus, Star, X } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import type { ChangeEvent } from "react";

import { Button } from "@/components/custom/button";
import { Tag } from "@/components/custom/tag";
import { IMAGE_ACCEPT } from "@/shared/images/constants";
import { PRODUCT_LIMITS } from "@/shared/products/constants";

import { PRODUCTS_CONTENT } from "../content";
import type {
  ProductImagesInputProps,
  ProductImagesProblem,
} from "../types";

const INPUT_ID = "product-images";

export function ProductImagesInput({
  images,
  mainKey,
  onAdd,
  onRemove,
  onSelectMain,
}: ProductImagesInputProps) {
  const content = PRODUCTS_CONTENT.form;
  const errors = PRODUCTS_CONTENT.errors;
  const max = PRODUCT_LIMITS.images.max;
  const [problem, setProblem] = useState<ProductImagesProblem | null>(null);
  const canAdd = images.length < max;

  const messages: Record<ProductImagesProblem, string> = {
    type: errors.imageType,
    size: errors.imageSize,
    limit: errors.imagesLimit.replace("{max}", String(max)),
  };

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(event.target.files ?? []);

    event.target.value = "";

    if (files.length === 0) return;

    setProblem(onAdd(files));
  };

  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-center justify-between gap-2">
        <label htmlFor={INPUT_ID} className="text-sm font-medium">
          {content.images}
        </label>
        <span className="text-xs font-medium text-muted-foreground">
          {images.length}/{max}
        </span>
      </div>

      <input
        id={INPUT_ID}
        type="file"
        multiple
        accept={IMAGE_ACCEPT}
        disabled={!canAdd}
        onChange={handleChange}
        className="sr-only"
      />

      <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {images.map((image) => {
          const isMain = image.key === mainKey;

          return (
            <li
              key={image.key}
              className={`relative aspect-16/10 overflow-hidden border-2 bg-secondary ${
                isMain ? "border-primary" : "border-edge"
              }`}
            >
              <Image
                src={image.previewUrl}
                alt=""
                fill
                unoptimized={Boolean(image.file)}
                sizes="(min-width: 640px) 12rem, 45vw"
                className="object-cover"
              />

              {isMain && (
                <Tag
                  color="MAIN"
                  variant="solid"
                  size="xs"
                  className="absolute inset-s-1.5 top-1.5"
                >
                  {content.imageMain}
                </Tag>
              )}

              <div className="absolute inset-x-1.5 bottom-1.5 flex items-center justify-between gap-1.5">
                {isMain ? (
                  <span />
                ) : (
                  <Button
                    type="button"
                    size="icon"
                    color="NEUTRAL"
                    onClick={() => onSelectMain(image.key)}
                    aria-label={content.imageMakeMain}
                    className="size-8"
                  >
                    <Star aria-hidden="true" className="size-4" />
                  </Button>
                )}

                <Button
                  type="button"
                  size="icon"
                  color="DANGER"
                  onClick={() => onRemove(image.key)}
                  aria-label={content.imageRemove}
                  className="size-8"
                >
                  <X aria-hidden="true" className="size-4" />
                </Button>
              </div>
            </li>
          );
        })}

        {canAdd && (
          <li>
            <label
              htmlFor={INPUT_ID}
              className="flex aspect-16/10 cursor-pointer flex-col items-center justify-center gap-2 border-2 border-dashed border-edge bg-card p-3 text-center text-muted-foreground transition-colors hover:border-primary hover:text-primary"
            >
              <ImagePlus aria-hidden="true" className="size-6" />
              <span className="text-sm">{content.imageAdd}</span>
            </label>
          </li>
        )}
      </ul>

      {problem && (
        <span role="alert" className="text-xs font-medium text-danger">
          {messages[problem]}
        </span>
      )}

      <p className="text-xs leading-6 text-muted-foreground">
        {content.imagesHint.replace("{max}", String(max))}
      </p>
    </div>
  );
}
