"use client";

import { useState } from "react";

import { Tabs } from "@/components/custom/tabs";
import type { Locale } from "@/shared/i18n/config";

import { AI_CONTENT } from "../content";
import type { ArticlePreviewProps } from "../types";
import { ContentPreview } from "./ContentPreview";

export function ArticlePreview({ article, options }: ArticlePreviewProps) {
  const content = AI_CONTENT.preview;
  const [locale, setLocale] = useState<Locale>("ar");
  const isArabic = locale === "ar";

  const category = options.categories.find(
    (item) => item.value === article.categoryId,
  );
  const tags = options.tags.filter((item) =>
    article.tagIds.includes(item.value),
  );

  const meta = [
    {
      label: content.seoTitle,
      value: isArabic ? article.seoTitleAr : article.seoTitleEn,
    },
    {
      label: content.seoDescription,
      value: isArabic ? article.seoDescriptionAr : article.seoDescriptionEn,
    },
    {
      label: content.keywords,
      value: isArabic ? article.keywordsAr : article.keywordsEn,
    },
    { label: content.category, value: category?.label ?? "" },
    { label: content.tags, value: tags.map((tag) => tag.label).join("، ") },
  ];

  return (
    <div className="flex flex-col gap-4">
      <Tabs<Locale>
        label={content.tabsLabel}
        value={locale}
        onChange={setLocale}
        items={[
          { value: "ar", label: content.contentAr },
          { value: "en", label: content.contentEn },
        ]}
      />

      <ContentPreview
        locale={locale}
        title={isArabic ? article.titleAr : article.titleEn}
        excerpt={isArabic ? article.excerptAr : article.excerptEn}
        blocks={isArabic ? article.contentAr : article.contentEn}
      />

      <dl className="grid gap-2 border-t border-border pt-4 text-sm">
        {meta.map((item) => (
          <div key={item.label} className="flex flex-col gap-0.5">
            <dt className="text-xs font-semibold text-primary">{item.label}</dt>
            <dd dir={isArabic ? "rtl" : "ltr"} className="leading-6">
              {item.value || content.none}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
