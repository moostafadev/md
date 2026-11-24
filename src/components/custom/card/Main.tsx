import type { CardProps } from "./types";

export default function Card({
  children,
  className = "",
  shadow = true,
  as = "div",
  ...props
}: CardProps) {
  const Component = as;

  return (
    <Component
      {...props}
      className={`surface border-2 border-(--edge) ${shadow ? "card-shadow" : "shadow-none"} ${className}`}
    >
      {children}
    </Component>
  );
}
