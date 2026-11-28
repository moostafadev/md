"use client";

import { useState, useTransition } from "react";

import { Button } from "@/components/custom/button";
import { Form } from "@/components/custom/form";
import { Input } from "@/components/custom/input";
import { Switch } from "@/components/custom/switch";
import { Textarea } from "@/components/custom/textarea";
import { useDialog } from "@/providers/dialog";
import { useToast } from "@/providers/toast";
import { FAQ_LIMITS } from "@/shared/faqs/constants";

import { createFaqAction, updateFaqAction } from "../actions";
import { FAQS_CONTENT } from "../content";
import { getOptionalTextRules, getTextRules } from "../lib";
import type { FaqFormProps, FaqFormValues } from "../types";

export function FaqForm({ faq }: FaqFormProps) {
  const content = FAQS_CONTENT.form;
  const { closeDialog } = useDialog();
  const { toast } = useToast();
  const [error, setError] = useState<string>();
  const [pending, startTransition] = useTransition();
  const isEdit = Boolean(faq);

  const questionRules = getTextRules(FAQ_LIMITS.question, {
    required: content.required,
    length: content.questionLength,
  });

  const answerRules = getTextRules(FAQ_LIMITS.answer, {
    required: content.required,
    length: content.answerLength,
  });

  const categoryRules = getOptionalTextRules(
    FAQ_LIMITS.category,
    content.categoryLength,
  );

  const handleSubmit = (values: FaqFormValues) => {
    setError(undefined);

    startTransition(async () => {
      const result = faq
        ? await updateFaqAction(faq.id, values)
        : await createFaqAction(values);

      if (!result.ok) {
        setError(result.message);
        return;
      }

      toast.success(
        isEdit ? FAQS_CONTENT.toast.updated : FAQS_CONTENT.toast.created,
      );
      closeDialog();
    });
  };

  return (
    <Form<FaqFormValues>
      onSubmit={handleSubmit}
      defaultValues={{
        questionAr: faq?.questionAr ?? "",
        questionEn: faq?.questionEn ?? "",
        answerAr: faq?.answerAr ?? "",
        answerEn: faq?.answerEn ?? "",
        categoryAr: faq?.categoryAr ?? "",
        categoryEn: faq?.categoryEn ?? "",
        active: faq?.active ?? true,
      }}
      className="flex flex-col gap-5"
    >
      <div className="flex max-h-[65vh] flex-col gap-5 overflow-y-auto pb-1.5 pe-3 ps-1 pt-1">
        {error && (
          <div
            role="alert"
            className="border-2 border-danger/30 bg-danger/10 p-3 text-sm font-medium text-danger"
          >
            {error}
          </div>
        )}

        <div className="grid gap-5 md:grid-cols-2">
          <section className="flex flex-col gap-4">
            <h3 className="text-sm font-semibold text-primary">
              {content.arabicSection}
            </h3>

            <Input<FaqFormValues>
              name="questionAr"
              label={content.questionAr}
              placeholder={content.questionArPlaceholder}
              rules={questionRules}
            />

            <Textarea<FaqFormValues>
              name="answerAr"
              rows={5}
              label={content.answerAr}
              placeholder={content.answerArPlaceholder}
              rules={answerRules}
            />

            <Input<FaqFormValues>
              name="categoryAr"
              label={content.categoryAr}
              placeholder={content.categoryArPlaceholder}
              rules={categoryRules}
            />
          </section>

          <section className="flex flex-col gap-4">
            <h3 className="text-sm font-semibold text-primary">
              {content.englishSection}
            </h3>

            <Input<FaqFormValues>
              name="questionEn"
              dir="ltr"
              label={content.questionEn}
              placeholder={content.questionEnPlaceholder}
              rules={questionRules}
            />

            <Textarea<FaqFormValues>
              name="answerEn"
              dir="ltr"
              rows={5}
              label={content.answerEn}
              placeholder={content.answerEnPlaceholder}
              rules={answerRules}
            />

            <Input<FaqFormValues>
              name="categoryEn"
              dir="ltr"
              label={content.categoryEn}
              placeholder={content.categoryEnPlaceholder}
              rules={categoryRules}
            />
          </section>
        </div>

        <p className="text-xs leading-6 text-muted-foreground">
          {content.answerHint}
        </p>

        <Switch<FaqFormValues> name="active" label={content.active} />
      </div>

      <div className="flex flex-wrap items-center justify-end gap-3 border-t border-border pb-1.5 pe-1.5 pt-4">
        <Button
          variant="outline"
          color="NEUTRAL"
          disabled={pending}
          onClick={closeDialog}
        >
          {content.cancel}
        </Button>

        <Button type="submit" color="MAIN" shadow loading={pending}>
          {isEdit ? content.submitEdit : content.submitCreate}
        </Button>
      </div>
    </Form>
  );
}
