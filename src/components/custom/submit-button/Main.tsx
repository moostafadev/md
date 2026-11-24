"use client";

import { useFormStatus } from "react-dom";

import { Button } from "@/components/custom/button";
import type { SubmitButtonProps } from "./types";

export default function SubmitButton({
  children,
  ...props
}: SubmitButtonProps) {
  const { pending } = useFormStatus();

  return (
    <Button {...props} type="submit" loading={pending}>
      {children}
    </Button>
  );
}
