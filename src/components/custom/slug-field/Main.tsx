"use client";

import { useEffect } from "react";
import { get, useFormContext, useWatch } from "react-hook-form";
import type { FieldValues, Path, PathValue } from "react-hook-form";

import { Button } from "@/components/custom/button";
import { Input } from "@/components/custom/input";
import { slugify } from "@/shared/blog/slug";

import type { SlugFieldProps } from "./types";

export default function SlugField<T extends FieldValues>({
  name,
  sourceName,
  label,
  placeholder,
  regenerateLabel,
  dir,
  autoFill = false,
  rules,
}: SlugFieldProps<T>) {
  const { control, setValue, formState } = useFormContext<T>();
  const source: unknown = useWatch({ control, name: sourceName });
  const dirty = Boolean(get(formState.dirtyFields, name));
  const generated = slugify(typeof source === "string" ? source : "");

  useEffect(() => {
    if (autoFill && !dirty) {
      setValue(name, generated as PathValue<T, Path<T>>);
    }
  }, [autoFill, dirty, generated, name, setValue]);

  return (
    <div className="flex flex-col gap-1">
      <Input<T>
        name={name}
        label={label}
        placeholder={placeholder}
        dir={dir}
        rules={rules}
      />
      <Button
        type="button"
        variant="link"
        color="MAIN"
        size="xs"
        className="w-fit"
        onClick={() =>
          setValue(name, generated as PathValue<T, Path<T>>, {
            shouldDirty: true,
            shouldValidate: true,
          })
        }
      >
        {regenerateLabel}
      </Button>
    </div>
  );
}
