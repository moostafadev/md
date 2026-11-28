"use client";

import { useState, useTransition } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

import { Button, getButtonClassName } from "@/components/custom/button";
import { Card } from "@/components/custom/card";
import { Form } from "@/components/custom/form";
import { Input } from "@/components/custom/input";
import { Switch } from "@/components/custom/switch";
import { Textarea } from "@/components/custom/textarea";
import { getTextRules } from "@/features/admin/services/lib";
import { useToast } from "@/providers/toast";
import { PRODUCT_LIMITS } from "@/shared/products/constants";

import { createProductAction, updateProductAction } from "../actions";
import { PRODUCTS_PATH } from "../constants";
import { PRODUCTS_CONTENT } from "../content";
import { useProductImages } from "../hooks/useProductImages";
import {
  getProductUrlRules,
  toProductFormData,
  toProductImageDrafts,
} from "../lib";
import type { ProductFormProps, ProductFormValues } from "../types";
import { ProductImagesInput } from "./ProductImagesInput";
import { ProductSeoFields } from "./ProductSeoFields";

export function ProductForm({ product }: ProductFormProps) {
  const content = PRODUCTS_CONTENT.form;
  const router = useRouter();
  const { toast } = useToast();
  const [error, setError] = useState<string>();
  const [pending, startTransition] = useTransition();
  const initial = toProductImageDrafts(product?.images ?? []);
  const gallery = useProductImages(initial.drafts, initial.mainKey);
  const isEdit = Boolean(product);

  const titleRules = getTextRules(PRODUCT_LIMITS.title, {
    required: content.required,
    length: content.titleLength,
  });
  const descriptionRules = getTextRules(PRODUCT_LIMITS.description, {
    required: content.required,
    length: content.descriptionLength,
  });
  const urlRules = getProductUrlRules(content.invalidUrl);

  const handleSubmit = (values: ProductFormValues) => {
    setError(undefined);

    startTransition(async () => {
      const data = toProductFormData(values, gallery.images, gallery.mainKey);
      const result = product
        ? await updateProductAction(product.id, data)
        : await createProductAction(data);

      if (!result.ok) {
        setError(result.message);
        return;
      }

      toast.success(
        isEdit
          ? PRODUCTS_CONTENT.toast.updated
          : PRODUCTS_CONTENT.toast.created,
      );
      router.push(PRODUCTS_PATH);
    });
  };

  return (
    <Card className="p-4 md:p-6">
      <Form<ProductFormValues>
        onSubmit={handleSubmit}
        defaultValues={{
          titleAr: product?.titleAr ?? "",
          titleEn: product?.titleEn ?? "",
          descriptionAr: product?.descriptionAr ?? "",
          descriptionEn: product?.descriptionEn ?? "",
          previewUrl: product?.previewUrl ?? "",
          seoTitleAr: product?.seoTitleAr ?? "",
          seoTitleEn: product?.seoTitleEn ?? "",
          seoDescriptionAr: product?.seoDescriptionAr ?? "",
          seoDescriptionEn: product?.seoDescriptionEn ?? "",
          keywordsAr: product?.keywordsAr ?? "",
          keywordsEn: product?.keywordsEn ?? "",
          active: product?.active ?? true,
          comingSoon: product?.comingSoon ?? false,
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
            <Input<ProductFormValues>
              name="titleAr"
              label={content.titleAr}
              placeholder={content.titleArPlaceholder}
              rules={titleRules}
            />
            <Textarea<ProductFormValues>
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
            <Input<ProductFormValues>
              name="titleEn"
              dir="ltr"
              label={content.titleEn}
              placeholder={content.titleEnPlaceholder}
              rules={titleRules}
            />
            <Textarea<ProductFormValues>
              name="descriptionEn"
              dir="ltr"
              rows={5}
              label={content.descriptionEn}
              placeholder={content.descriptionEnPlaceholder}
              rules={descriptionRules}
            />
          </section>
        </div>

        <section className="flex flex-col gap-4 border-t border-border pt-6">
          <h2 className="text-sm font-semibold text-primary">
            {content.detailsSection}
          </h2>
          <Input<ProductFormValues>
            name="previewUrl"
            dir="ltr"
            label={content.preview}
            placeholder={content.previewPlaceholder}
            rules={urlRules}
          />
          <p className="text-xs leading-6 text-muted-foreground">
            {content.previewHint}
          </p>
        </section>

        <ProductSeoFields />

        <div className="border-t border-border pt-6">
          <ProductImagesInput
            images={gallery.images}
            mainKey={gallery.mainKey}
            onAdd={gallery.add}
            onRemove={gallery.remove}
            onSelectMain={gallery.selectMain}
          />
        </div>

        <section className="flex flex-col gap-4 border-t border-border pt-6">
          <Switch<ProductFormValues> name="active" label={content.active} />

          <div className="flex flex-col gap-2">
            <Switch<ProductFormValues>
              name="comingSoon"
              label={content.comingSoon}
            />
            <p className="text-xs leading-6 text-muted-foreground">
              {content.comingSoonHint}
            </p>
          </div>
        </section>

        <div className="flex flex-wrap items-center justify-end gap-3 border-t border-border pb-1.5 pe-1.5 pt-5">
          <Link
            href={PRODUCTS_PATH}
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
