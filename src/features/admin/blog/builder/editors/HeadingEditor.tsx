import { HEADING_LEVELS } from "@/shared/blog/constants";

import { SelectField, TextField } from "../fields";
import type { BlockEditorProps } from "../types";

export function HeadingEditor({
  block,
  onChange,
  dir,
  labels,
}: BlockEditorProps<"heading">) {
  const copy = labels.heading;

  return (
    <div className="grid gap-3 md:grid-cols-[14rem_1fr]">
      <SelectField
        label={copy.level}
        value={String(block.level)}
        onChange={(value) =>
          onChange({ ...block, level: Number(value) as typeof block.level })
        }
        options={HEADING_LEVELS.map((level) => ({
          value: String(level),
          label: copy.levels[level],
        }))}
      />
      <TextField
        label={copy.text}
        value={block.text}
        dir={dir}
        placeholder={copy.placeholder}
        onChange={(text) => onChange({ ...block, text })}
      />
    </div>
  );
}
