import type { FieldValues, Path } from "react-hook-form";

export interface FieldCounterProps<T extends FieldValues> {
  name: Path<T>;
  max: number;
  min?: number;
  className?: string;
}
