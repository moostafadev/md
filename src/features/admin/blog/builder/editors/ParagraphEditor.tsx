import { RewriteBar } from "../../ai/components/RewriteBar";
import { BLOG_TOOLS_CONTENT } from "../../tools/content";
import { RichTextField } from "../fields";
import type { BlockEditorProps, FocusPosition, ParagraphKeys } from "../types";

type ParagraphEditorProps = BlockEditorProps<"paragraph"> & {
  focus?: FocusPosition | null;
  keys?: ParagraphKeys;
};

export function ParagraphEditor({
  block,
  onChange,
  dir,
  labels,
  focus,
  keys,
}: ParagraphEditorProps) {
  return (
    <div className="flex flex-col gap-2">
      <RichTextField
        value={block.text}
        dir={dir}
        placeholder={BLOG_TOOLS_CONTENT.shortcuts.paragraphPlaceholder}
        labels={labels.format}
        focus={focus}
        keys={keys}
        onChange={(text) => onChange({ ...block, text })}
      />

      <RewriteBar
        text={block.text}
        locale={dir === "rtl" ? "ar" : "en"}
        onAccept={(text) => onChange({ ...block, text })}
      />
    </div>
  );
}
