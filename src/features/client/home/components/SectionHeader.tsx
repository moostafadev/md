import { Reveal } from "@/components/custom/reveal";

import type { SectionHeaderProps } from "../types";

export function SectionHeader({
  id,
  eyebrow,
  title,
  titleHighlight,
  description,
  action,
}: SectionHeaderProps) {
  const titleParts = titleHighlight ? title.split(titleHighlight) : [title];

  return (
    <Reveal>
      <header className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
        <div className="flex max-w-2xl flex-col gap-3">
          <p className="text-sm font-semibold text-primary-text">{eyebrow}</p>

          <h2 id={id} className="text-3xl font-bold md:text-4xl">
            {titleHighlight
              ? titleParts.map((part, index) => (
                  <span key={index}>
                    {part}
                    {index < titleParts.length - 1 && (
                      <span className="text-primary">{titleHighlight}</span>
                    )}
                  </span>
                ))
              : title}
          </h2>

          <p className="leading-7 text-muted-foreground">{description}</p>
        </div>

        {action}
      </header>
    </Reveal>
  );
}
