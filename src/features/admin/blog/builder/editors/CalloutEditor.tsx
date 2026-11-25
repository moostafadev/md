import { CALLOUT_TONES } from "@/shared/blog/constants";

import { RichTextField, SelectField, TextField } from "../fields";
import type { BlockEditorProps } from "../types";

export function CalloutEditor({
  block,
  onChange,
  dir,
  labels,
}: BlockEditorProps<"callout">) {
  const copy = labels.callout;

  return (
    <div className="flex flex-col gap-3">
      <div className="grid gap-3 md:grid-cols-[14rem_1fr]">
        <SelectField
          label={copy.tone}
          value={block.tone}
          onChange={(value) =>
            onChange({ ...block, tone: value as typeof block.tone })
          }
          options={CALLOUT_TONES.map((tone) => ({
            value: tone,
            label: copy.tones[tone],
          }))}
        />
        <TextField
          label={copy.title}
          value={block.title}
          dir={dir}
          onChange={(title) => onChange({ ...block, title })}
        />
      </div>
      <RichTextField
        label={copy.text}
        value={block.text}
        dir={dir}
        labels={labels.format}
        onChange={(text) => onChange({ ...block, text })}
      />
    </div>
  );
}
