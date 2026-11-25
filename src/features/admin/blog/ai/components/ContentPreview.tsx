import { BlockPreview } from "../../builder/BlockPreview";
import type { ContentPreviewProps } from "../types";

export function ContentPreview({
  locale,
  title,
  excerpt,
  blocks,
}: ContentPreviewProps) {
  return (
    <div
      dir={locale === "ar" ? "rtl" : "ltr"}
      lang={locale}
      className="flex flex-col gap-3"
    >
      {title && <h3 className="text-xl font-bold">{title}</h3>}

      {excerpt && <p className="leading-7 text-muted-foreground">{excerpt}</p>}

      <div className="max-h-128 overflow-y-auto">
        <BlockPreview blocks={blocks} locale={locale} />
      </div>
    </div>
  );
}
