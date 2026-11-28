import type { SectionHeaderProps } from "../types";

export function SectionHeader({
  id,
  eyebrow,
  title,
  description,
  action,
}: SectionHeaderProps) {
  return (
    <header className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
      <div className="flex max-w-2xl flex-col gap-3">
        <p className="text-sm font-semibold text-primary-text">{eyebrow}</p>

        <h2 id={id} className="text-3xl font-bold md:text-4xl">
          {title}
        </h2>

        <p className="leading-7 text-muted-foreground">{description}</p>
      </div>

      {action}
    </header>
  );
}
