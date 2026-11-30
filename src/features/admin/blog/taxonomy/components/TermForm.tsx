"use client";

import { useState, useTransition } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

import { Button, getButtonClassName } from "@/components/custom/button";
import { Card } from "@/components/custom/card";
import { Form } from "@/components/custom/form";
import { Input } from "@/components/custom/input";
import { SlugField } from "@/components/custom/slug-field";
import { Switch } from "@/components/custom/switch";
import { getTextRules } from "@/features/admin/services/lib";
import { useToast } from "@/providers/toast";
import { BLOG_LIMITS } from "@/shared/blog/constants";

import { BLOG_CONTENT } from "../../content";
import type { TermFormProps, TermFormValues } from "../../types";
import { createTermAction, updateTermAction } from "../actions";
import { TAXONOMY_PATHS } from "../constants";

export function TermForm({ kind, term }: TermFormProps) {
  const content = BLOG_CONTENT.taxonomy;
  const copy = content[kind];
  const form = copy.fields;
  const router = useRouter();
  const { toast } = useToast();
  const [error, setError] = useState<string>();
  const [pending, startTransition] = useTransition();
  const isEdit = Boolean(term);
  const path = TAXONOMY_PATHS[kind];

  const titleRules = getTextRules(BLOG_LIMITS.term.title, {
    required: BLOG_CONTENT.form.required,
    length: BLOG_CONTENT.form.titleLength,
  });

  const handleSubmit = (values: TermFormValues) => {
    setError(undefined);

    startTransition(async () => {
      const result = term
        ? await updateTermAction(term.id, values)
        : await createTermAction(kind, values);

      if (!result.ok) {
        setError(result.message);
        return;
      }

      toast.success(isEdit ? copy.updated : copy.created);
      router.push(path);
    });
  };

  return (
    <Card className="p-4 md:p-6">
      <Form<TermFormValues>
        onSubmit={handleSubmit}
        defaultValues={{
          titleAr: term?.titleAr ?? "",
          titleEn: term?.titleEn ?? "",
          slug: term?.slug ?? "",
          active: term?.active ?? true,
        }}
        className="flex flex-col gap-6"
      >
        {error && (
          <div
            role="alert"
            className="border-2 border-danger/30 bg-danger/10 p-3 text-sm font-medium text-danger"
          >
            {error}
          </div>
        )}

        <div className="grid gap-4 md:grid-cols-2">
          <Input<TermFormValues>
            name="titleAr"
            label={form.titleAr}
            placeholder={form.titleArPlaceholder}
            rules={titleRules}
          />
          <Input<TermFormValues>
            name="titleEn"
            dir="ltr"
            label={form.titleEn}
            placeholder={form.titleEnPlaceholder}
            rules={titleRules}
          />
        </div>

        <SlugField<TermFormValues>
          name="slug"
          sourceName="titleEn"
          dir="ltr"
          label={form.slug}
          placeholder={form.slugPlaceholder}
          regenerateLabel={BLOG_CONTENT.form.slugRegenerate}
          autoFill={!isEdit}
          rules={{ required: BLOG_CONTENT.form.required }}
        />

        <Switch<TermFormValues> name="active" label={form.active} />

        <div className="flex flex-wrap items-center justify-end gap-3 border-t border-border pb-1.5 pe-1.5 pt-5">
          <Link
            href={path}
            className={getButtonClassName({
              variant: "outline",
              color: "NEUTRAL",
            })}
          >
            {copy.cancel}
          </Link>

          <Button type="submit" color="MAIN" shadow loading={pending}>
            {isEdit ? copy.submitEdit : copy.submitCreate}
          </Button>
        </div>
      </Form>
    </Card>
  );
}
