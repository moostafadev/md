import type { FieldValues, Path, RegisterOptions } from "react-hook-form";

export interface OptionGridOption {
  value: string;
  label: string;
  description?: string;
}

export interface OptionGridProps<T extends FieldValues> {
  name: Path<T>;
  options: OptionGridOption[];
  label?: string;
  rules?: RegisterOptions<T, Path<T>>;
  columns?: 1 | 2;
  className?: string;
  onSelect?: (value: string) => void;
}
