import type { FieldValues, Path } from "react-hook-form";

export interface SwitchProps<T extends FieldValues = FieldValues> {
  name?: Path<T>;
  label?: string;
  disabled?: boolean;
  className?: string;
  checked?: boolean;
  onCheckedChange?: (checked: boolean) => void;
  onValueChange?: (value: boolean) => void;
  shadow?: boolean;
}
