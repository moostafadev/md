import { Download } from "lucide-react";

import { getButtonClassName } from "@/components/custom/button";

import { HOME_CONTENT } from "../content";
import { getExportHref } from "../lib";
import type { ExportButtonProps } from "../types";

export function ExportButton({ range }: ExportButtonProps) {
  const content = HOME_CONTENT.export;

  return (
    <a
      href={getExportHref(range)}
      download
      title={content.title}
      className={getButtonClassName({
        color: "MAIN",
        variant: "outline",
        size: "sm",
        className: "w-full sm:w-auto",
      })}
    >
      <Download aria-hidden="true" className="size-4" />
      {content.label}
    </a>
  );
}
