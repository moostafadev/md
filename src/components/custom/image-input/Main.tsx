"use client";

import { ImagePlus, X } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import { useFormContext } from "react-hook-form";
import type { FieldValues } from "react-hook-form";

import { Button } from "@/components/custom/button";
import type { ImageInputProps } from "./types";

export default function ImageInput<T extends FieldValues>({
  name,
  label,
  className,
  rules,
  accept = "image/*",
  onValueChange,
  shadow = true,
}: ImageInputProps<T>) {
  const { register, setValue } = useFormContext<T>();
  const [preview, setPreview] = useState<string>();

  const clear = () => {
    setPreview((current) => {
      if (current) URL.revokeObjectURL(current);
      return undefined;
    });
    setValue(name, undefined as T[typeof name]);
    onValueChange?.(null);
  };

  return (
    <div className={`flex flex-col gap-2 ${className ?? ""}`}>
      {label && <label htmlFor={name} className="text-sm font-medium text-foreground">{label}</label>}
      <div className={`relative flex min-h-36 items-center justify-center border-2 border-dashed border-(--edge) bg-card ${shadow ? "field-shadow" : "overflow-hidden"}`}>
        {preview ? (
          <>
            <Image src={preview} alt="" fill unoptimized className="object-cover" />
            <Button type="button" size="icon" variant="soft" color="NEUTRAL" onClick={clear} aria-label="Remove image" className="absolute end-2 top-2 size-8">
              <X className="size-4" />
            </Button>
          </>
        ) : (
          <label htmlFor={name} className="flex cursor-pointer flex-col items-center gap-2 p-6 text-muted-foreground">
            <ImagePlus className="size-6" />
            <span className="text-sm">Choose image</span>
          </label>
        )}
        <input
          id={name}
          type="file"
          accept={accept}
          className="sr-only"
          {...register(name, rules)}
          onChange={(event) => {
            const file = event.target.files?.[0] ?? null;
            if (!file) return;
            setPreview((current) => {
              if (current) URL.revokeObjectURL(current);
              return URL.createObjectURL(file);
            });
            onValueChange?.(file);
          }}
        />
      </div>
    </div>
  );
}
