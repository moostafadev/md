import type { ReactNode } from "react";
import type { FieldValues, SubmitHandler, UseFormProps, UseFormReturn } from "react-hook-form";

export interface FormProps<T extends FieldValues> extends UseFormProps<T> {
  onSubmit: SubmitHandler<T>;
  children: ReactNode;
  className?: string;
  onFormReady?: (methods: UseFormReturn<T>) => void;
}
