import { AreaField, SelectField } from "../fields";
import type { BlockEditorProps } from "../types";

export function ListEditor({
  block,
  onChange,
  dir,
  labels,
}: BlockEditorProps<"list">) {
  const copy = labels.list;

  return (
    <div className="flex flex-col gap-3">
      <div className="max-w-xs">
        <SelectField
          label={copy.style}
          value={block.ordered ? "ordered" : "unordered"}
          onChange={(value) =>
            onChange({ ...block, ordered: value === "ordered" })
          }
          options={[
            { value: "unordered", label: copy.unordered },
            { value: "ordered", label: copy.ordered },
          ]}
        />
      </div>
      <AreaField
        label={copy.items}
        hint={copy.itemsHint}
        dir={dir}
        value={block.items.join("\n")}
        onChange={(value) => onChange({ ...block, items: value.split("\n") })}
      />
    </div>
  );
}
