import type { BlockEditorProps } from "../types";

export function DividerEditor({ labels }: BlockEditorProps<"divider">) {
  return <p className="text-sm text-muted-foreground">{labels.divider.hint}</p>;
}
