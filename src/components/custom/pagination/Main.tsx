import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";

import { getButtonClassName } from "@/components/custom/button";

import type { PaginationProps } from "./types";

const ACTIVE = getButtonClassName({
  variant: "outline",
  color: "NEUTRAL",
  size: "sm",
});

const DISABLED = `${ACTIVE} pointer-events-none opacity-60`;

export default function Pagination({
  page,
  totalPages,
  getHref,
  labels,
}: PaginationProps) {
  if (totalPages <= 1) return null;

  const hasPrevious = page > 1;
  const hasNext = page < totalPages;

  const status = labels.status
    .replace("{page}", String(page))
    .replace("{total}", String(totalPages));

  const previous = (
    <>
      <ArrowLeft aria-hidden="true" className="size-4 rtl:rotate-180" />
      {labels.previous}
    </>
  );

  const next = (
    <>
      {labels.next}
      <ArrowRight aria-hidden="true" className="size-4 rtl:rotate-180" />
    </>
  );

  return (
    <nav
      aria-label={labels.navigation}
      className="flex flex-wrap items-center justify-between gap-3"
    >
      {hasPrevious ? (
        <Link href={getHref(page - 1)} rel="prev" className={ACTIVE}>
          {previous}
        </Link>
      ) : (
        <span aria-disabled="true" className={DISABLED}>
          {previous}
        </span>
      )}

      <span className="text-sm text-muted-foreground" aria-live="polite">
        {status}
      </span>

      {hasNext ? (
        <Link href={getHref(page + 1)} rel="next" className={ACTIVE}>
          {next}
        </Link>
      ) : (
        <span aria-disabled="true" className={DISABLED}>
          {next}
        </span>
      )}
    </nav>
  );
}
