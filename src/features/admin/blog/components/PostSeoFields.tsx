import { FieldCounter } from "@/components/custom/field-counter";
import { Input } from "@/components/custom/input";
import { TagInput } from "@/components/custom/tag-input";
import { Textarea } from "@/components/custom/textarea";
import { getOptionalTextRules } from "@/features/admin/services/lib";
import { BLOG_LIMITS } from "@/shared/blog/constants";

import { BLOG_CONTENT } from "../content";
import type { PostFormValues } from "../types";

export function PostSeoFields() {
  const content = BLOG_CONTENT.form;

  const titleRules = getOptionalTextRules(
    BLOG_LIMITS.seoTitle,
    content.seoTitleLength,
  );

  const descriptionRules = getOptionalTextRules(
    BLOG_LIMITS.seoDescription,
    content.seoDescriptionLength,
  );

  const keywordsHint = content.keywordsHint.replace(
    "{max}",
    String(BLOG_LIMITS.keywords.count),
  );

  return (
    <section className="flex flex-col gap-4 border-t border-border pt-6">
      <div className="flex flex-col gap-1">
        <h2 className="text-sm font-semibold text-primary">
          {content.seoSection}
        </h2>
        <p className="text-xs leading-6 text-muted-foreground">
          {content.seoHint}
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <div className="flex flex-col gap-4">
          <h3 className="text-sm font-semibold">{content.seoArabicSection}</h3>

          <div className="flex flex-col gap-1">
            <Input<PostFormValues>
              name="seoTitleAr"
              label={content.seoTitleAr}
              placeholder={content.seoTitleArPlaceholder}
              rules={titleRules}
            />
            <FieldCounter<PostFormValues>
              name="seoTitleAr"
              min={BLOG_LIMITS.seoTitle.min}
              max={BLOG_LIMITS.seoTitle.max}
              className="self-end"
            />
          </div>

          <div className="flex flex-col gap-1">
            <Textarea<PostFormValues>
              name="seoDescriptionAr"
              rows={4}
              label={content.seoDescriptionAr}
              placeholder={content.seoDescriptionArPlaceholder}
              rules={descriptionRules}
            />
            <FieldCounter<PostFormValues>
              name="seoDescriptionAr"
              min={BLOG_LIMITS.seoDescription.min}
              max={BLOG_LIMITS.seoDescription.max}
              className="self-end"
            />
          </div>

          <div className="flex flex-col gap-2">
            <TagInput<PostFormValues>
              name="keywordsAr"
              label={content.keywordsAr}
              placeholder={content.keywordsArPlaceholder}
              limitLabel={content.keywordsLimit}
              removeLabel={content.keywordsRemove}
              maxTags={BLOG_LIMITS.keywords.count}
              maxTagLength={BLOG_LIMITS.keywords.tagMax}
            />
            <p className="text-xs leading-6 text-muted-foreground">
              {keywordsHint}
            </p>
          </div>
        </div>

        <div className="flex flex-col gap-4">
          <h3 className="text-sm font-semibold">{content.seoEnglishSection}</h3>

          <div className="flex flex-col gap-1">
            <Input<PostFormValues>
              name="seoTitleEn"
              dir="ltr"
              label={content.seoTitleEn}
              placeholder={content.seoTitleEnPlaceholder}
              rules={titleRules}
            />
            <FieldCounter<PostFormValues>
              name="seoTitleEn"
              min={BLOG_LIMITS.seoTitle.min}
              max={BLOG_LIMITS.seoTitle.max}
              className="self-end"
            />
          </div>

          <div className="flex flex-col gap-1">
            <Textarea<PostFormValues>
              name="seoDescriptionEn"
              dir="ltr"
              rows={4}
              label={content.seoDescriptionEn}
              placeholder={content.seoDescriptionEnPlaceholder}
              rules={descriptionRules}
            />
            <FieldCounter<PostFormValues>
              name="seoDescriptionEn"
              min={BLOG_LIMITS.seoDescription.min}
              max={BLOG_LIMITS.seoDescription.max}
              className="self-end"
            />
          </div>

          <div className="flex flex-col gap-2">
            <TagInput<PostFormValues>
              name="keywordsEn"
              dir="ltr"
              label={content.keywordsEn}
              placeholder={content.keywordsEnPlaceholder}
              limitLabel={content.keywordsLimit}
              removeLabel={content.keywordsRemove}
              maxTags={BLOG_LIMITS.keywords.count}
              maxTagLength={BLOG_LIMITS.keywords.tagMax}
            />
            <p className="text-xs leading-6 text-muted-foreground">
              {keywordsHint}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
