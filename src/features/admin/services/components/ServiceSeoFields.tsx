import { Input } from "@/components/custom/input";
import { TagInput } from "@/components/custom/tag-input";
import { Textarea } from "@/components/custom/textarea";
import { SERVICE_LIMITS } from "@/shared/services/constants";

import { SERVICES_CONTENT } from "../content";
import { getOptionalTextRules } from "../lib";
import type { ServiceFormValues } from "../types";

export function ServiceSeoFields() {
  const content = SERVICES_CONTENT.form;

  const titleRules = getOptionalTextRules(
    SERVICE_LIMITS.seoTitle,
    content.seoTitleLength,
  );

  const descriptionRules = getOptionalTextRules(
    SERVICE_LIMITS.seoDescription,
    content.seoDescriptionLength,
  );

  const keywordsHint = content.keywordsHint.replace(
    "{max}",
    String(SERVICE_LIMITS.keywords.count),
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

          <Input<ServiceFormValues>
            name="seoTitleAr"
            label={content.seoTitleAr}
            placeholder={content.seoTitleArPlaceholder}
            rules={titleRules}
          />

          <Textarea<ServiceFormValues>
            name="seoDescriptionAr"
            rows={4}
            label={content.seoDescriptionAr}
            placeholder={content.seoDescriptionArPlaceholder}
            rules={descriptionRules}
          />

          <div className="flex flex-col gap-2">
            <TagInput<ServiceFormValues>
              name="keywordsAr"
              label={content.keywordsAr}
              placeholder={content.keywordsArPlaceholder}
              limitLabel={content.keywordsLimit}
              removeLabel={content.keywordsRemove}
              maxTags={SERVICE_LIMITS.keywords.count}
              maxTagLength={SERVICE_LIMITS.keywords.tagMax}
            />
            <p className="text-xs leading-6 text-muted-foreground">
              {keywordsHint}
            </p>
          </div>
        </div>

        <div className="flex flex-col gap-4">
          <h3 className="text-sm font-semibold">{content.seoEnglishSection}</h3>

          <Input<ServiceFormValues>
            name="seoTitleEn"
            dir="ltr"
            label={content.seoTitleEn}
            placeholder={content.seoTitleEnPlaceholder}
            rules={titleRules}
          />

          <Textarea<ServiceFormValues>
            name="seoDescriptionEn"
            dir="ltr"
            rows={4}
            label={content.seoDescriptionEn}
            placeholder={content.seoDescriptionEnPlaceholder}
            rules={descriptionRules}
          />

          <div className="flex flex-col gap-2">
            <TagInput<ServiceFormValues>
              name="keywordsEn"
              dir="ltr"
              label={content.keywordsEn}
              placeholder={content.keywordsEnPlaceholder}
              limitLabel={content.keywordsLimit}
              removeLabel={content.keywordsRemove}
              maxTags={SERVICE_LIMITS.keywords.count}
              maxTagLength={SERVICE_LIMITS.keywords.tagMax}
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
