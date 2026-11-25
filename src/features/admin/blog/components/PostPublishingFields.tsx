"use client";

import { useFormContext, useWatch } from "react-hook-form";

import { ChipSelect } from "@/components/custom/chip-select";
import { Input } from "@/components/custom/input";
import { Select } from "@/components/custom/select";
import type { SelectOption } from "@/components/custom/select";
import { Switch } from "@/components/custom/switch";
import { BLOG_LIMITS, POST_STATUSES } from "@/shared/blog/constants";

import { BLOG_CONTENT } from "../content";
import type { PostFormOptions, PostFormValues } from "../types";

const STATUS_OPTIONS: SelectOption[] = POST_STATUSES.map((value) => ({
  value,
  label: BLOG_CONTENT.form.statuses[value],
}));

export function PostPublishingFields({
  options,
}: {
  options: PostFormOptions;
}) {
  const content = BLOG_CONTENT.form;
  const { control } = useFormContext<PostFormValues>();
  const status = useWatch({ control, name: "status" });

  return (
    <section className="flex flex-col gap-4 border-t border-border pt-6">
      <h2 className="text-sm font-semibold text-primary">
        {content.publishingSection}
      </h2>

      <div className="grid gap-4 md:grid-cols-2">
        <Select<PostFormValues>
          name="status"
          label={content.status}
          options={STATUS_OPTIONS}
        />

        {status === "SCHEDULED" && (
          <Input<PostFormValues>
            name="publishedAt"
            type="datetime-local"
            dir="ltr"
            label={content.publishedAt}
            rules={{ required: content.required }}
          />
        )}

        <Select<PostFormValues>
          name="categoryId"
          label={content.category}
          options={[
            { value: "", label: content.noCategory },
            ...options.categories,
          ]}
        />
      </div>

      <ChipSelect<PostFormValues>
        name="tagIds"
        label={content.tags}
        options={options.tags}
        emptyLabel={content.tagsEmpty}
        max={BLOG_LIMITS.tags.count}
      />

      <Switch<PostFormValues> name="featured" label={content.featured} />
    </section>
  );
}
