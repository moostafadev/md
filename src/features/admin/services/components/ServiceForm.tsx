"use client";

import { useState, useTransition } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

import { Button, getButtonClassName } from "@/components/custom/button";
import { Card } from "@/components/custom/card";
import { Form } from "@/components/custom/form";
import { ImageInput } from "@/components/custom/image-input";
import { Input } from "@/components/custom/input";
import { Switch } from "@/components/custom/switch";
import { Textarea } from "@/components/custom/textarea";
import { useToast } from "@/providers/toast";
import { IMAGE_ACCEPT } from "@/shared/images/constants";
import { SERVICE_LIMITS } from "@/shared/services/constants";

import { createServiceAction, updateServiceAction } from "../actions";
import { SERVICES_PATH } from "../constants";
import { SERVICES_CONTENT } from "../content";
import { getImageRules, getTextRules, toServiceFormData } from "../lib";
import type { ServiceFormProps, ServiceFormValues } from "../types";
import { ServiceSeoFields } from "./ServiceSeoFields";

export function ServiceForm({ service }: ServiceFormProps) {
  const content = SERVICES_CONTENT.form;
  const router = useRouter();
  const { toast } = useToast();
  const [error, setError] = useState<string>();
  const [removeImage, setRemoveImage] = useState(false);
  const [pending, startTransition] = useTransition();
  const isEdit = Boolean(service);

  const titleRules = getTextRules(SERVICE_LIMITS.title, {
    required: content.required,
    length: content.titleLength,
  });

  const descriptionRules = getTextRules(SERVICE_LIMITS.description, {
    required: content.required,
    length: content.descriptionLength,
  });

  const imageRules = getImageRules({
    type: SERVICES_CONTENT.errors.imageType,
    size: SERVICES_CONTENT.errors.imageSize,
  });

  const handleSubmit = (values: ServiceFormValues) => {
    setError(undefined);

    startTransition(async () => {
      const data = toServiceFormData(values, removeImage);
      const result = service
        ? await updateServiceAction(service.id, data)
        : await createServiceAction(data);

      if (!result.ok) {
        setError(result.message);
        return;
      }

      toast.success(
        isEdit
          ? SERVICES_CONTENT.toast.updated
          : SERVICES_CONTENT.toast.created,
      );
      router.push(SERVICES_PATH);
    });
  };

  return (
    <Card className="p-4 md:p-6">
      <Form<ServiceFormValues>
        onSubmit={handleSubmit}
        defaultValues={{
          titleAr: service?.titleAr ?? "",
          titleEn: service?.titleEn ?? "",
          descriptionAr: service?.descriptionAr ?? "",
          descriptionEn: service?.descriptionEn ?? "",
          seoTitleAr: service?.seoTitleAr ?? "",
          seoTitleEn: service?.seoTitleEn ?? "",
          seoDescriptionAr: service?.seoDescriptionAr ?? "",
          seoDescriptionEn: service?.seoDescriptionEn ?? "",
          keywordsAr: service?.keywordsAr ?? "",
          keywordsEn: service?.keywordsEn ?? "",
          active: service?.active ?? true,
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

        <div className="grid gap-6 md:grid-cols-2">
          <section className="flex flex-col gap-4">
            <h2 className="text-sm font-semibold text-primary">
              {content.arabicSection}
            </h2>

            <Input<ServiceFormValues>
              name="titleAr"
              label={content.titleAr}
              placeholder={content.titleArPlaceholder}
              rules={titleRules}
            />

            <Textarea<ServiceFormValues>
              name="descriptionAr"
              rows={5}
              label={content.descriptionAr}
              placeholder={content.descriptionArPlaceholder}
              rules={descriptionRules}
            />
          </section>

          <section className="flex flex-col gap-4">
            <h2 className="text-sm font-semibold text-primary">
              {content.englishSection}
            </h2>

            <Input<ServiceFormValues>
              name="titleEn"
              dir="ltr"
              label={content.titleEn}
              placeholder={content.titleEnPlaceholder}
              rules={titleRules}
            />

            <Textarea<ServiceFormValues>
              name="descriptionEn"
              dir="ltr"
              rows={5}
              label={content.descriptionEn}
              placeholder={content.descriptionEnPlaceholder}
              rules={descriptionRules}
            />
          </section>
        </div>

        <ServiceSeoFields />

        <div className="flex flex-col gap-2 border-t border-border pt-6">
          <ImageInput<ServiceFormValues>
            name="image"
            label={content.image}
            className="w-full max-w-xs"
            accept={IMAGE_ACCEPT}
            defaultPreview={service?.imageUrl ?? undefined}
            chooseLabel={content.imageChoose}
            removeLabel={content.imageRemove}
            rules={imageRules}
            onValueChange={(file) => setRemoveImage(file === null)}
          />
          <p className="text-xs leading-6 text-muted-foreground">
            {content.imageHint}
          </p>
        </div>

        <Switch<ServiceFormValues> name="active" label={content.active} />

        <div className="flex flex-wrap items-center justify-end gap-3 border-t border-border pb-1.5 pe-1.5 pt-5">
          <Link
            href={SERVICES_PATH}
            className={getButtonClassName({
              variant: "outline",
              color: "NEUTRAL",
            })}
          >
            {content.cancel}
          </Link>

          <Button type="submit" color="MAIN" shadow loading={pending}>
            {isEdit ? content.submitEdit : content.submitCreate}
          </Button>
        </div>
      </Form>
    </Card>
  );
}
