import type { SectionHeadingProps } from "../types";

export function SectionHeading({
  id,
  eyebrow,
  title,
  description,
}: SectionHeadingProps) {
  return (
    <div className="flex max-w-2xl flex-col gap-3">
      <p className="text-sm font-semibold text-primary">{eyebrow}</p>
      <h2 id={id} className="text-3xl font-bold md:text-4xl">
        {title}
      </h2>
      <p className="leading-7 text-muted-foreground">{description}</p>
    </div>
  );
}
