"use client";

import {
  Bold,
  Code,
  Highlighter,
  Italic,
  Link2,
  Strikethrough,
} from "lucide-react";
import { useEffect, useRef } from "react";
import type { ClipboardEvent, KeyboardEvent } from "react";
import type { LucideIcon } from "lucide-react";

import { Button } from "@/components/custom/button";
import { insertLink, wrapSelection } from "@/shared/blog/inline-format";
import type { TextSelection } from "@/shared/blog/inline-format";

import type { BuilderLabels, FocusPosition, ParagraphKeys } from "../types";
import { AreaField } from "./AreaField";

type RichTextFieldProps = {
  label?: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  dir: "ltr" | "rtl";
  labels: BuilderLabels["format"];
  focus?: FocusPosition | null;
  keys?: ParagraphKeys;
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
  focus,
  keys,
}: RichTextFieldProps) {
  const ref = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    const element = ref.current;

    if (!focus || !element) return;

    const position = focus === "end" ? element.value.length : 0;

    element.focus();
    element.setSelectionRange(position, position);
  }, [focus]);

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
    if (event.ctrlKey || event.metaKey) {
      const action = actions.find(
        (item) => item.shortcut === event.key.toLowerCase(),
      );

      if (!action) return;

      event.preventDefault();
      apply(action);

      return;
    }

    if (!keys || event.nativeEvent.isComposing) return;

    const element = event.currentTarget;

    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      keys.onSplit(
        value.slice(0, element.selectionStart).trimEnd(),
        value.slice(element.selectionEnd).trimStart(),
      );

      return;
    }

    if (event.key === "/" && value === "") {
      event.preventDefault();
      keys.onSlash();

      return;
    }

    if (event.key === "Backspace" && value === "") {
      event.preventDefault();
      keys.onRemoveEmpty();
    }
  };

  const handlePaste = (event: ClipboardEvent<HTMLTextAreaElement>) => {
    if (!keys) return;

    const text = event.clipboardData.getData("text/plain");

    if (text && keys.onPasteMarkdown(text)) event.preventDefault();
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
        onPaste={handlePaste}
      />
    </div>
  );
}
