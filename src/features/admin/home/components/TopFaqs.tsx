import { Card } from "@/components/custom/card";
import { Tag } from "@/components/custom/tag";

import { HOME_CONTENT } from "../content";
import { formatNumber, formatShare } from "../lib";
import type { TopFaqsProps } from "../types";

export function TopFaqs({ faqs }: TopFaqsProps) {
  const content = HOME_CONTENT.faqs;
  const units = HOME_CONTENT.units;
  const max = Math.max(1, ...faqs.items.map((faq) => faq.clicks));

  return (
    <Card
      as="section"
      className="flex min-w-0 flex-col gap-3 p-3 md:gap-4 md:p-4"
    >
      <header className="flex flex-col gap-1">
        <h2 className="text-base font-semibold sm:text-lg">{content.title}</h2>
        <p className="text-sm text-muted-foreground">{content.description}</p>
      </header>

      {faqs.items.length === 0 ? (
        <p className="text-sm text-muted-foreground">{content.empty}</p>
      ) : (
        <ol className="flex min-w-0 flex-col gap-3">
          {faqs.items.map((faq, index) => (
            <li key={faq.id} className="flex min-w-0 flex-col gap-1.5">
              <div className="flex items-center justify-between gap-3 text-sm">
                <span className="flex min-w-0 items-center gap-2">
                  <span
                    aria-hidden="true"
                    className="shrink-0 tabular-nums text-muted-foreground"
                  >
                    {formatNumber(index + 1)}
                  </span>

                  <span title={faq.question} className="truncate font-medium">
                    {faq.question}
                  </span>

                  {faq.active ? null : (
                    <Tag size="xs" color="WARNING" className="shrink-0">
                      {content.hidden}
                    </Tag>
                  )}
                </span>

                <span className="shrink-0 tabular-nums text-muted-foreground">
                  {formatNumber(faq.clicks)} {units.clicks}
                </span>
              </div>

              <span
                aria-hidden="true"
                className="block h-1.5 w-full bg-secondary"
              >
                <span
                  className="block h-full bg-primary"
                  style={{ width: `${(faq.clicks / max) * 100}%` }}
                />
              </span>

              {faqs.total > 0 ? (
                <p className="text-xs text-muted-foreground">
                  {formatShare(faq.clicks / faqs.total)}
                </p>
              ) : null}
            </li>
          ))}
        </ol>
      )}
    </Card>
  );
}
