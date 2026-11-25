import type { FieldValues, Path, RegisterOptions } from "react-hook-form";

export interface SlugFieldProps<T extends FieldValues> {
  name: Path<T>;
  sourceName: Path<T>;
  label?: string;
  placeholder?: string;
  regenerateLabel: string;
  dir?: "ltr" | "rtl";
  autoFill?: boolean;
  rules?: RegisterOptions<T, Path<T>>;
}
