import type { FieldValues, Path, RegisterOptions } from "react-hook-form";

export interface ImageInputProps<T extends FieldValues> {
  name: Path<T>;
  label?: string;
  className?: string;
  rules?: RegisterOptions<T, Path<T>>;
  accept?: string;
  onValueChange?: (file: File | null) => void;
  shadow?: boolean;
  defaultPreview?: string;
  chooseLabel?: string;
  removeLabel?: string;
}
