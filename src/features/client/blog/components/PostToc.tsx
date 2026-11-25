import { Card } from "@/components/custom/card";

import type { PostTocProps } from "../types";

const INDENT = { 2: "", 3: "ps-3", 4: "ps-6" } as const;

export function PostToc({ items, title }: PostTocProps) {
  if (items.length === 0) return null;

  return (
    <Card className="flex flex-col gap-3 p-4">
      <h2 className="text-sm font-semibold text-primary">{title}</h2>

      <nav aria-label={title}>
        <ul className="flex flex-col gap-2">
          {items.map((item) => (
            <li key={item.id} className={INDENT[item.level]}>
              <a
                href={`#${item.id}`}
                className="text-sm leading-6 text-muted-foreground transition-colors hover:text-primary"
              >
                {item.text}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </Card>
  );
}
