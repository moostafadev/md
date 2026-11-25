import { RichTextField, TextField } from "../fields";
import type { BlockEditorProps } from "../types";

export function QuoteEditor({
  block,
  onChange,
  dir,
  labels,
}: BlockEditorProps<"quote">) {
  const copy = labels.quote;

  return (
    <div className="flex flex-col gap-3">
      <RichTextField
        label={copy.text}
        value={block.text}
        dir={dir}
        labels={labels.format}
        onChange={(text) => onChange({ ...block, text })}
      />
      <TextField
        label={copy.cite}
        value={block.cite}
        dir={dir}
        onChange={(cite) => onChange({ ...block, cite })}
      />
    </div>
  );
}
