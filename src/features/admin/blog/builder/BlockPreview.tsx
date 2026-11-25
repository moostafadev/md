import { BlogContent } from "@/components/blog";
import { cleanBlocks } from "@/shared/blog/clean";

import { BLOG_CONTENT } from "../content";
import type { BlockPreviewProps } from "./types";

export function BlockPreview({ blocks, locale }: BlockPreviewProps) {
  const cleaned = cleanBlocks(blocks);

  if (cleaned.length === 0) {
    return (
      <p className="border-2 border-dashed border-edge p-6 text-center text-sm text-muted-foreground">
        {BLOG_CONTENT.builder.previewEmpty}
      </p>
    );
  }

  return (
    <div
      dir={locale === "ar" ? "rtl" : "ltr"}
      lang={locale}
      className="border-2 border-edge bg-background p-4 md:p-6"
    >
      <BlogContent blocks={cleaned} locale={locale} />
    </div>
  );
}
