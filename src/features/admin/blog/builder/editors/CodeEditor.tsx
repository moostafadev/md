import { CODE_LANGUAGES } from "@/shared/blog/constants";

import { AreaField, SelectField, TextField } from "../fields";
import type { BlockEditorProps } from "../types";

export function CodeEditor({
  block,
  onChange,
  labels,
}: BlockEditorProps<"code">) {
  const copy = labels.code;

  return (
    <div className="flex flex-col gap-3">
      <div className="grid gap-3 md:grid-cols-2">
        <SelectField
          label={copy.language}
          value={block.language}
          onChange={(language) => onChange({ ...block, language })}
          options={CODE_LANGUAGES.map((language) => ({
            value: language,
            label: language,
          }))}
        />
        <TextField
          label={copy.filename}
          value={block.filename}
          dir="ltr"
          onChange={(filename) => onChange({ ...block, filename })}
        />
      </div>
      <AreaField
        label={copy.code}
        value={block.code}
        dir="ltr"
        spellCheck={false}
        className="min-h-40 font-mono"
        onChange={(code) => onChange({ ...block, code })}
      />
    </div>
  );
}
