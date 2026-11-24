"use client";

import { ImagePlus, X } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import { get, useFormContext, useFormState } from "react-hook-form";
import type { FieldError, FieldValues } from "react-hook-form";

import { Button } from "@/components/custom/button";
import type { ImageInputProps } from "./types";

function releasePreview(url?: string) {
  if (url?.startsWith("blob:")) URL.revokeObjectURL(url);
}

export default function ImageInput<T extends FieldValues>({
  name,
  label,
  className,
  rules,
  accept = "image/*",
  onValueChange,
  shadow = true,
  defaultPreview,
  chooseLabel = "Choose image",
  removeLabel = "Remove image",
}: ImageInputProps<T>) {
  const { register, setValue, control } = useFormContext<T>();
  const { errors } = useFormState({ control, name });
  const [preview, setPreview] = useState<string | undefined>(defaultPreview);
  const error = get(errors, name) as FieldError | undefined;
  const errorMessage =
    typeof error?.message === "string" && error.message
      ? error.message
      : undefined;
  const { onChange, ...registerProps } = register(name, rules);

  const clear = () => {
    releasePreview(preview);
    setPreview(undefined);
    setValue(name, undefined as T[typeof name]);
    onValueChange?.(null);
  };

  return (
    <div className={`flex flex-col gap-2 ${className ?? ""}`}>
      {label && (
        <label
          htmlFor={name}
          className={`text-sm font-medium ${error ? "text-danger" : "text-foreground"}`}
        >
          {label}
        </label>
      )}
      <div
        className={`relative flex aspect-[16/10] w-full items-center justify-center overflow-hidden border-2 border-dashed border-(--edge) bg-card ${shadow ? "field-shadow" : ""} ${error ? "border-danger!" : ""}`}
      >
        {preview ? (
          <>
            <Image
              src={preview}
              alt=""
              fill
              unoptimized
              className="object-cover"
            />
            <label htmlFor={name} className="absolute inset-0 cursor-pointer">
              <span className="sr-only">{chooseLabel}</span>
            </label>
            <Button
              type="button"
              size="icon"
              variant="soft"
              color="NEUTRAL"
              onClick={clear}
              aria-label={removeLabel}
              className="absolute end-2 top-2 size-8"
            >
              <X className="size-4" />
            </Button>
          </>
        ) : (
          <label
            htmlFor={name}
            className="flex cursor-pointer flex-col items-center gap-2 p-6 text-muted-foreground"
          >
            <ImagePlus className="size-6" />
            <span className="text-sm">{chooseLabel}</span>
          </label>
        )}
        <input
          id={name}
          type="file"
          accept={accept}
          className="sr-only"
          {...registerProps}
          onChange={(event) => {
            onChange(event);

            const file = event.target.files?.[0] ?? null;

            if (!file) return;

            releasePreview(preview);
            setPreview(URL.createObjectURL(file));
            onValueChange?.(file);
          }}
        />
      </div>
      {errorMessage && (
        <span className="text-xs font-medium text-danger">{errorMessage}</span>
      )}
    </div>
  );
}
