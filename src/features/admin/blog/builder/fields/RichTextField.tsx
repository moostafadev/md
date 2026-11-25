"use client";

import {
  Bold,
  Code,
  Highlighter,
  Italic,
  Link2,
  Strikethrough,
} from "lucide-react";
import { useRef } from "react";
import type { KeyboardEvent } from "react";
import type { LucideIcon } from "lucide-react";

import { Button } from "@/components/custom/button";
import { insertLink, wrapSelection } from "@/shared/blog/inline-format";
import type { TextSelection } from "@/shared/blog/inline-format";

import type { BuilderLabels } from "../types";
import { AreaField } from "./AreaField";

type RichTextFieldProps = {
  label?: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  dir: "ltr" | "rtl";
  labels: BuilderLabels["format"];
};

type FormatAction = {
  key: string;
  Icon: LucideIcon;
  label: string;
  shortcut?: string;
  run: (selection: TextSelection) => TextSelection;
};

export function RichTextField({
  label,
  value,
  onChange,
  placeholder,
  dir,
  labels,
}: RichTextFieldProps) {
  const ref = useRef<HTMLTextAreaElement>(null);

  const actions: FormatAction[] = [
    {
      key: "bold",
      Icon: Bold,
      label: labels.bold,
      shortcut: "b",
      run: (selection) =>
        wrapSelection(selection, "**", "**", labels.placeholder),
    },
    {
      key: "italic",
      Icon: Italic,
      label: labels.italic,
      shortcut: "i",
      run: (selection) =>
        wrapSelection(selection, "*", "*", labels.placeholder),
    },
    {
      key: "strike",
      Icon: Strikethrough,
      label: labels.strike,
      run: (selection) =>
        wrapSelection(selection, "~~", "~~", labels.placeholder),
    },
    {
      key: "highlight",
      Icon: Highlighter,
      label: labels.highlight,
      run: (selection) =>
        wrapSelection(selection, "==", "==", labels.placeholder),
    },
    {
      key: "code",
      Icon: Code,
      label: labels.code,
      run: (selection) =>
        wrapSelection(selection, "`", "`", labels.placeholder),
    },
    {
      key: "link",
      Icon: Link2,
      label: labels.link,
      shortcut: "k",
      run: (selection) => insertLink(selection, labels.placeholder),
    },
  ];

  const apply = (action: FormatAction) => {
    const element = ref.current;

    if (!element) return;

    const next = action.run({
      value,
      start: element.selectionStart,
      end: element.selectionEnd,
    });

    onChange(next.value);

    requestAnimationFrame(() => {
      element.focus();
      element.setSelectionRange(next.start, next.end);
    });
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLTextAreaElement>) => {
    if (!event.ctrlKey && !event.metaKey) return;

    const action = actions.find(
      (item) => item.shortcut === event.key.toLowerCase(),
    );

    if (!action) return;

    event.preventDefault();
    apply(action);
  };

  return (
    <div className="flex flex-col gap-1">
      <div className="flex flex-wrap items-center gap-0.5">
        {actions.map((action) => (
          <Button
            key={action.key}
            type="button"
            size="icon"
            variant="ghost"
            color="NEUTRAL"
            onClick={() => apply(action)}
            aria-label={action.label}
            title={action.label}
            className="size-8"
          >
            <action.Icon aria-hidden="true" className="size-4" />
          </Button>
        ))}
      </div>

      <AreaField
        ref={ref}
        label={label}
        value={value}
        dir={dir}
        placeholder={placeholder}
        onChange={onChange}
        onKeyDown={handleKeyDown}
      />
    </div>
  );
}
