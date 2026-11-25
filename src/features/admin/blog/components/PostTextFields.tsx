import { FieldCounter } from "@/components/custom/field-counter";
import { Input } from "@/components/custom/input";
import { SlugField } from "@/components/custom/slug-field";
import { Textarea } from "@/components/custom/textarea";
import { getTextRules } from "@/features/admin/services/lib";
import { BLOG_LIMITS } from "@/shared/blog/constants";

import { BLOG_CONTENT } from "../content";
import type { PostFormValues } from "../types";

export function PostTextFields({ isEdit }: { isEdit: boolean }) {
  const content = BLOG_CONTENT.form;

  const titleRules = getTextRules(BLOG_LIMITS.title, {
    required: content.required,
    length: content.titleLength,
  });

  const excerptRules = getTextRules(BLOG_LIMITS.excerpt, {
    required: content.required,
    length: content.excerptLength,
  });

  const slugRules = { required: content.required };

  return (
    <div className="grid gap-6 md:grid-cols-2">
      <section className="flex flex-col gap-4">
        <h2 className="text-sm font-semibold text-primary">
          {content.arabicSection}
        </h2>

        <Input<PostFormValues>
          name="titleAr"
          label={content.titleAr}
          placeholder={content.titleArPlaceholder}
          rules={titleRules}
        />

        <SlugField<PostFormValues>
          name="slugAr"
          sourceName="titleAr"
          label={content.slug}
          placeholder={content.slugArPlaceholder}
          regenerateLabel={content.slugRegenerate}
          autoFill={!isEdit}
          rules={slugRules}
        />

        <div className="flex flex-col gap-1">
          <Textarea<PostFormValues>
            name="excerptAr"
            rows={4}
            label={content.excerptAr}
            placeholder={content.excerptArPlaceholder}
            rules={excerptRules}
          />
          <FieldCounter<PostFormValues>
            name="excerptAr"
            min={BLOG_LIMITS.excerpt.min}
            max={BLOG_LIMITS.excerpt.max}
            className="self-end"
          />
        </div>
      </section>

      <section className="flex flex-col gap-4">
        <h2 className="text-sm font-semibold text-primary">
          {content.englishSection}
        </h2>

        <Input<PostFormValues>
          name="titleEn"
          dir="ltr"
          label={content.titleEn}
          placeholder={content.titleEnPlaceholder}
          rules={titleRules}
        />

        <SlugField<PostFormValues>
          name="slugEn"
          sourceName="titleEn"
          dir="ltr"
          label={content.slug}
          placeholder={content.slugEnPlaceholder}
          regenerateLabel={content.slugRegenerate}
          autoFill={!isEdit}
          rules={slugRules}
        />

        <div className="flex flex-col gap-1">
          <Textarea<PostFormValues>
            name="excerptEn"
            dir="ltr"
            rows={4}
            label={content.excerptEn}
            placeholder={content.excerptEnPlaceholder}
            rules={excerptRules}
          />
          <FieldCounter<PostFormValues>
            name="excerptEn"
            min={BLOG_LIMITS.excerpt.min}
            max={BLOG_LIMITS.excerpt.max}
            className="self-end"
          />
        </div>
      </section>
    </div>
  );
}
