"use client";

import { useEffect } from "react";
import { FormProvider, useForm } from "react-hook-form";
import type { FieldValues } from "react-hook-form";

import type { FormProps } from "./types";

export default function Form<T extends FieldValues>({
  onSubmit,
  children,
  className,
  onFormReady,
  ...formOptions
}: FormProps<T>) {
  const methods = useForm<T>(formOptions);

  useEffect(() => {
    onFormReady?.(methods);
  }, [methods, onFormReady]);

  return (
    <FormProvider {...methods}>
      <form onSubmit={methods.handleSubmit(onSubmit)} className={className}>
        {children}
      </form>
    </FormProvider>
  );
}
