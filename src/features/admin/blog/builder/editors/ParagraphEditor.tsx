import { RichTextField } from "../fields";
import type { BlockEditorProps } from "../types";

export function ParagraphEditor({
  block,
  onChange,
  dir,
  labels,
}: BlockEditorProps<"paragraph">) {
  return (
    <RichTextField
      value={block.text}
      dir={dir}
      placeholder={labels.paragraph.placeholder}
      labels={labels.format}
      onChange={(text) => onChange({ ...block, text })}
    />
  );
}
