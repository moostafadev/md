import type { ButtonProps } from "@/components/custom/button";

export type SubmitButtonProps = Omit<ButtonProps, "type" | "loading">;
