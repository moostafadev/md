import { Reveal } from "@/components/custom/reveal";

import type { BlogSectionProps } from "../types";

export function BlogSection({
  id,
  eyebrow,
  title,
  description,
  children,
}: BlogSectionProps) {
  const headingId = `${id}-heading`;

  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className="flex scroll-mt-32 flex-col gap-4 md:scroll-mt-24 md:gap-6"
    >
      <Reveal>
        <header className="flex max-w-2xl flex-col gap-1.5 border-s-4 border-primary ps-4">
          <p className="text-sm font-semibold text-primary">{eyebrow}</p>

          <h2 id={headingId} className="text-3xl font-bold md:text-4xl">
            {title}
          </h2>

          <p className="leading-7 text-muted-foreground">{description}</p>
        </header>
      </Reveal>

      {children}
    </section>
  );
}
