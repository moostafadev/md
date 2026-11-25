"use client";

import { ImagePlus, X } from "lucide-react";
import Image from "next/image";
import type { ChangeEvent } from "react";

import { Button } from "@/components/custom/button";
import { Spin } from "@/components/icons";
import { BLOG_LIMITS } from "@/shared/blog/constants";
import type { ImageAsset } from "@/shared/blog/blocks";
import { IMAGE_ACCEPT } from "@/shared/images/constants";

import { SelectField, TextField } from "../fields";
import { useBlogImageUpload } from "../hooks/useBlogImageUpload";
import type { BlockEditorProps } from "../types";

export function GalleryEditor({
  block,
  onChange,
  dir,
  labels,
}: BlockEditorProps<"gallery">) {
  const copy = labels.gallery;
  const { upload, pending, error } = useBlogImageUpload();
  const inputId = `gallery-${block.id}`;
  const canAdd = block.images.length < BLOG_LIMITS.gallery.images;

  const handleChange = async (event: ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(event.target.files ?? []);

    event.target.value = "";

    const added: ImageAsset[] = [];

    for (const file of files.slice(
      0,
      BLOG_LIMITS.gallery.images - block.images.length,
    )) {
      const image = await upload(file);

      if (image) added.push(image);
    }

    if (added.length > 0) {
      onChange({ ...block, images: [...block.images, ...added] });
    }
  };

  const updateImage = (index: number, patch: Partial<ImageAsset>) =>
    onChange({
      ...block,
      images: block.images.map((image, position) =>
        position === index ? { ...image, ...patch } : image,
      ),
    });

  const removeImage = (index: number) =>
    onChange({
      ...block,
      images: block.images.filter((_, position) => position !== index),
    });

  return (
    <div className="flex flex-col gap-3">
      <div className="max-w-xs">
        <SelectField
          label={copy.columns}
          value={String(block.columns)}
          onChange={(value) =>
            onChange({
              ...block,
              columns: Number(value) as typeof block.columns,
            })
          }
          options={[
            { value: "2", label: "2" },
            { value: "3", label: "3" },
          ]}
        />
      </div>

      <input
        id={inputId}
        type="file"
        multiple
        accept={IMAGE_ACCEPT}
        disabled={pending || !canAdd}
        onChange={handleChange}
        className="sr-only"
      />

      {block.images.length === 0 && (
        <p className="text-sm text-muted-foreground">{copy.empty}</p>
      )}

      <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {block.images.map((image, index) => (
          <li
            key={image.publicId || image.url}
            className="flex flex-col gap-2 border-2 border-edge bg-card p-2"
          >
            <div className="relative aspect-16/10 overflow-hidden bg-secondary">
              <Image
                src={image.url}
                alt=""
                fill
                sizes="16rem"
                className="object-cover"
              />
              <Button
                type="button"
                size="icon"
                color="DANGER"
                onClick={() => removeImage(index)}
                aria-label={copy.remove}
                className="absolute inset-e-1.5 top-1.5 size-7"
              >
                <X aria-hidden="true" className="size-4" />
              </Button>
            </div>
            <TextField
              label={copy.alt}
              value={image.alt}
              dir={dir}
              onChange={(alt) => updateImage(index, { alt })}
            />
          </li>
        ))}
      </ul>

      {canAdd && (
        <label
          htmlFor={inputId}
          className="flex w-fit cursor-pointer items-center gap-2 border-2 border-dashed border-edge bg-card px-4 py-2 text-sm text-muted-foreground transition-colors hover:border-primary hover:text-primary"
        >
          {pending ? (
            <Spin className="size-4" />
          ) : (
            <ImagePlus aria-hidden="true" className="size-4" />
          )}
          {pending ? labels.image.uploading : copy.add}
        </label>
      )}

      {error && (
        <span role="alert" className="text-xs font-medium text-danger">
          {error}
        </span>
      )}
    </div>
  );
}
