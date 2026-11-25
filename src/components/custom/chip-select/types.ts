import type { FieldValues, Path } from "react-hook-form";

export interface ChipOption {
  value: string;
  label: string;
}

export interface ChipSelectProps<T extends FieldValues> {
  name: Path<T>;
  options: ChipOption[];
  label?: string;
  emptyLabel?: string;
  max?: number;
  className?: string;
}
