"use client";

import { X } from "lucide-react";
import { useRef, useState } from "react";
import type { ChangeEvent, KeyboardEvent } from "react";
import { Controller, useFormContext } from "react-hook-form";
import type { FieldValues } from "react-hook-form";

import {
  TAG_SEPARATOR,
  TAG_SEPARATOR_KEYS,
  mergeTags,
  parseTags,
  serializeTags,
  splitTags,
} from "./lib";
import type { TagInputProps } from "./types";

export default function TagInput<T extends FieldValues>({
  name,
  label,
  placeholder,
  limitLabel,
  removeLabel = "Remove {tag}",
  maxTags = 10,
  maxTagLength = 30,
  className,
  dir,
  shadow = true,
  rules,
}: TagInputProps<T>) {
  const { control } = useFormContext<T>();
  const inputRef = useRef<HTMLInputElement>(null);
  const [draft, setDraft] = useState("");

  return (
    <Controller
      name={name}
      control={control}
      rules={rules}
      render={({ field, fieldState }) => {
        const tags = parseTags(field.value);
        const full = tags.length >= maxTags;
        const error = fieldState.error;

        const update = (next: string[]) => field.onChange(serializeTags(next));

        const commit = (incoming: string[]) => {
          const next = mergeTags(tags, incoming, maxTags, maxTagLength);

          if (next.length !== tags.length) update(next);

          setDraft("");
        };

        const remove = (tag: string) => {
          update(tags.filter((item) => item !== tag));
          inputRef.current?.focus();
        };

        const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
          const value = event.target.value;

          if (TAG_SEPARATOR.test(value)) {
            commit(splitTags(value));
            return;
          }

          setDraft(value);
        };

        const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
          if (event.nativeEvent.isComposing) return;

          if (event.key === "Enter" || TAG_SEPARATOR_KEYS.has(event.key)) {
            event.preventDefault();
            commit(splitTags(draft));
            return;
          }

          if (event.key === "Backspace" && draft === "" && tags.length > 0) {
            update(tags.slice(0, -1));
          }
        };

        const handleBlur = () => {
          commit(splitTags(draft));
          field.onBlur();
        };

        return (
          <div dir={dir} className={`flex flex-col gap-1 ${className ?? ""}`}>
            <div className="flex items-center justify-between gap-2">
              {label && (
                <label
                  htmlFor={name}
                  className={`text-sm font-medium ${error ? "text-danger" : "text-foreground"}`}
                >
                  {label}
                </label>
              )}
              <span
                aria-live="polite"
                className={`ms-auto text-xs font-medium ${full ? "text-primary" : "text-muted-foreground"}`}
              >
                {tags.length}/{maxTags}
              </span>
            </div>

            <div
              onClick={() => inputRef.current?.focus()}
              className={`flex min-h-10 cursor-text flex-wrap items-center gap-2 border-2 border-(--edge) bg-card p-2 transition-colors focus-within:border-primary ${shadow ? "field-shadow" : ""} ${error ? "border-danger!" : ""}`}
            >
              {tags.map((tag) => (
                <span
                  key={tag}
                  className="inline-flex max-w-full items-center gap-1 border border-primary/30 bg-primary/10 py-1 ps-2.5 pe-1 text-xs font-medium text-primary"
                >
                  <span className="truncate">{tag}</span>
                  <button
                    type="button"
                    onClick={() => remove(tag)}
                    aria-label={removeLabel.replace("{tag}", tag)}
                    className="flex size-5 shrink-0 cursor-pointer items-center justify-center text-primary transition-colors hover:bg-primary hover:text-primary-foreground"
                  >
                    <X aria-hidden="true" className="size-3" />
                  </button>
                </span>
              ))}

              <input
                id={name}
                ref={inputRef}
                type="text"
                value={draft}
                disabled={full}
                enterKeyHint="enter"
                autoComplete="off"
                placeholder={full ? limitLabel : placeholder}
                onChange={handleChange}
                onKeyDown={handleKeyDown}
                onBlur={handleBlur}
                className="min-w-32 flex-1 bg-transparent px-1 py-0.5 text-sm text-foreground outline-none placeholder:text-muted-foreground disabled:cursor-not-allowed"
              />
            </div>

            {error?.message && (
              <span className="text-xs font-medium text-danger">
                {error.message}
              </span>
            )}
          </div>
        );
      }}
    />
  );
}
