"use client";

import { ImagePlus } from "lucide-react";
import Image from "next/image";
import type { ChangeEvent } from "react";

import { Spin } from "@/components/icons";
import { IMAGE_ACCEPT } from "@/shared/images/constants";

import { TextField } from "../fields";
import { useBlogImageUpload } from "../hooks/useBlogImageUpload";
import type { BlockEditorProps } from "../types";

export function ImageEditor({
  block,
  onChange,
  dir,
  labels,
}: BlockEditorProps<"image">) {
  const copy = labels.image;
  const { upload, pending, error } = useBlogImageUpload();
  const inputId = `image-${block.id}`;

  const handleChange = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];

    event.target.value = "";

    if (!file) return;

    const image = await upload(file);

    if (image) {
      onChange({ ...block, ...image, alt: block.alt, caption: block.caption });
    }
  };

  return (
    <div className="flex flex-col gap-3">
      <input
        id={inputId}
        type="file"
        accept={IMAGE_ACCEPT}
        disabled={pending}
        onChange={handleChange}
        className="sr-only"
      />

      {block.url ? (
        <div className="flex flex-col items-start gap-2">
          <Image
            src={block.url}
            alt=""
            width={block.width || 1600}
            height={block.height || 900}
            sizes="24rem"
            className="h-auto max-h-64 w-auto max-w-full border-2 border-edge"
          />
          <label
            htmlFor={inputId}
            className="cursor-pointer text-sm font-medium text-primary underline underline-offset-4"
          >
            {pending ? copy.uploading : copy.replace}
          </label>
        </div>
      ) : (
        <label
          htmlFor={inputId}
          className="flex cursor-pointer flex-col items-center justify-center gap-2 border-2 border-dashed border-edge bg-card p-6 text-center text-muted-foreground transition-colors hover:border-primary hover:text-primary"
        >
          {pending ? (
            <Spin className="size-6" />
          ) : (
            <ImagePlus aria-hidden="true" className="size-6" />
          )}
          <span className="text-sm">
            {pending ? copy.uploading : copy.upload}
          </span>
        </label>
      )}

      {error && (
        <span role="alert" className="text-xs font-medium text-danger">
          {error}
        </span>
      )}

      <div className="grid gap-3 md:grid-cols-2">
        <TextField
          label={copy.alt}
          value={block.alt}
          dir={dir}
          onChange={(alt) => onChange({ ...block, alt })}
        />
        <TextField
          label={copy.caption}
          value={block.caption}
          dir={dir}
          onChange={(caption) => onChange({ ...block, caption })}
        />
      </div>
    </div>
  );
}
