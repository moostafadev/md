import type { FieldValues, Path, RegisterOptions } from "react-hook-form";

export interface TagInputProps<T extends FieldValues> {
  name: Path<T>;
  label?: string;
  placeholder?: string;
  limitLabel?: string;
  removeLabel?: string;
  maxTags?: number;
  maxTagLength?: number;
  className?: string;
  dir?: "ltr" | "rtl";
  shadow?: boolean;
  rules?: RegisterOptions<T, Path<T>>;
}
