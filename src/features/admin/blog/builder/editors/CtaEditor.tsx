import { AreaField, TextField } from "../fields";
import type { BlockEditorProps } from "../types";

export function CtaEditor({
  block,
  onChange,
  dir,
  labels,
}: BlockEditorProps<"cta">) {
  const copy = labels.cta;

  return (
    <div className="flex flex-col gap-3">
      <TextField
        label={copy.title}
        value={block.title}
        dir={dir}
        onChange={(title) => onChange({ ...block, title })}
      />
      <AreaField
        label={copy.text}
        value={block.text}
        dir={dir}
        className="min-h-20"
        onChange={(text) => onChange({ ...block, text })}
      />
      <div className="grid gap-3 md:grid-cols-2">
        <TextField
          label={copy.label}
          value={block.label}
          dir={dir}
          onChange={(label) => onChange({ ...block, label })}
        />
        <TextField
          label={copy.url}
          hint={copy.urlHint}
          value={block.url}
          dir="ltr"
          onChange={(url) => onChange({ ...block, url })}
        />
      </div>
    </div>
  );
}
