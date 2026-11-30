import { FieldCounter } from "@/components/custom/field-counter";
import { Input } from "@/components/custom/input";
import { Textarea } from "@/components/custom/textarea";

import { BLOG_CONTENT } from "../content";
import type { PostFormValues } from "../types";
import { POSTER_TEXT_MAX, POSTER_TITLE_MAX } from "./constants";

export function PosterFields() {
  const content = BLOG_CONTENT.form;
  const errors = BLOG_CONTENT.errors;

  const titleRules = {
    maxLength: { value: POSTER_TITLE_MAX, message: errors.posterTitle },
  };

  const textRules = {
    maxLength: { value: POSTER_TEXT_MAX, message: errors.posterText },
  };

  return (
    <div className="grid gap-6 md:grid-cols-2">
      <div className="flex flex-col gap-4">
        <div className="flex flex-col gap-1">
          <Input<PostFormValues>
            name="posterTitleAr"
            label={content.posterTitleAr}
            placeholder={content.posterTitleArPlaceholder}
            rules={titleRules}
          />
          <FieldCounter<PostFormValues>
            name="posterTitleAr"
            max={POSTER_TITLE_MAX}
            className="self-end"
          />
        </div>

        <div className="flex flex-col gap-1">
          <Textarea<PostFormValues>
            name="posterTextAr"
            rows={3}
            label={content.posterTextAr}
            placeholder={content.posterTextArPlaceholder}
            rules={textRules}
          />
          <FieldCounter<PostFormValues>
            name="posterTextAr"
            max={POSTER_TEXT_MAX}
            className="self-end"
          />
        </div>
      </div>

      <div className="flex flex-col gap-4">
        <div className="flex flex-col gap-1">
          <Input<PostFormValues>
            name="posterTitleEn"
            dir="ltr"
            label={content.posterTitleEn}
            placeholder={content.posterTitleEnPlaceholder}
            rules={titleRules}
          />
          <FieldCounter<PostFormValues>
            name="posterTitleEn"
            max={POSTER_TITLE_MAX}
            className="self-end"
          />
        </div>

        <div className="flex flex-col gap-1">
          <Textarea<PostFormValues>
            name="posterTextEn"
            dir="ltr"
            rows={3}
            label={content.posterTextEn}
            placeholder={content.posterTextEnPlaceholder}
            rules={textRules}
          />
          <FieldCounter<PostFormValues>
            name="posterTextEn"
            max={POSTER_TEXT_MAX}
            className="self-end"
          />
        </div>
      </div>
    </div>
  );
}
