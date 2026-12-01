"use client";

import { useRef, useState, useTransition } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

import { Button, getButtonClassName } from "@/components/custom/button";
import { Card } from "@/components/custom/card";
import { Form } from "@/components/custom/form";
import { ImageInput } from "@/components/custom/image-input";
import { Tabs } from "@/components/custom/tabs";
import { getImageRules } from "@/features/admin/services/lib";
import { useToast } from "@/providers/toast";
import type { Block } from "@/shared/blog/blocks";
import { DEFAULT_POSTER_THEME_COLOR } from "@/shared/blog/poster";
import { IMAGE_ACCEPT } from "@/shared/images/constants";
import type { Locale } from "@/shared/i18n/config";

import { createPostAction, updatePostAction } from "../actions";
import { AiPanel } from "../ai/components/AiPanel";
import { ContentBuilder } from "../builder/ContentBuilder";
import { useBlocks } from "../builder/hooks/useBlocks";
import { BLOG_PATH } from "../constants";
import { BLOG_CONTENT } from "../content";
import { getDraftKey } from "../draft/constants";
import { DraftAutosave } from "../draft/DraftAutosave";
import { removeDraft } from "../draft/store";
import { toLocalInputValue, toPostFormData } from "../lib";
import type { PosterCaptureHandle } from "../poster";
import type { PostFormProps, PostFormValues } from "../types";
import { CopyContentButton } from "./CopyContentButton";
import { PostAutoFill } from "./PostAutoFill";
import { PostPublishingFields } from "./PostPublishingFields";
import { PostSeoFields } from "./PostSeoFields";
import { PostTextFields } from "./PostTextFields";
import { PosterGenerator } from "./PosterGenerator";

export function PostForm({ post, options, initialPrompt }: PostFormProps) {
  const content = BLOG_CONTENT.form;
  const router = useRouter();
  const { toast } = useToast();
  const [error, setError] = useState<string>();
  const [removeImage, setRemoveImage] = useState(false);
  const [contentLocale, setContentLocale] = useState<Locale>("ar");
  const [pending, startTransition] = useTransition();
  const posterRef = useRef<PosterCaptureHandle>(null);
  const blocksAr = useBlocks(post?.contentAr ?? []);
  const blocksEn = useBlocks(post?.contentEn ?? []);
  const isEdit = Boolean(post);
  const draftKey = getDraftKey(post?.id);

  const coverRules = getImageRules({
    type: BLOG_CONTENT.errors.imageType,
    size: BLOG_CONTENT.errors.imageSize,
  });

  const handleLocaleChange = (locale: Locale) => {
    blocksAr.clearFocus();
    blocksEn.clearFocus();
    setContentLocale(locale);
  };

  const handleRestore = (contentAr: Block[], contentEn: Block[]) => {
    blocksAr.replaceAll(contentAr);
    blocksEn.replaceAll(contentEn);
  };

  const handleSubmit = (values: PostFormValues) => {
    setError(undefined);

    startTransition(async () => {
      const hasCover =
        (Boolean(post?.cover?.url) && !removeImage) ||
        Boolean(values.cover?.length);

      const posters = hasCover
        ? null
        : ((await posterRef.current?.captureAll()) ?? null);

      const data = toPostFormData(
        values,
        blocksAr.blocks,
        blocksEn.blocks,
        removeImage,
        posters,
      );

      const result = post
        ? await updatePostAction(post.id, data)
        : await createPostAction(data);

      if (!result.ok) {
        setError(result.message);
        toast.error(result.message);
        return;
      }

      removeDraft(draftKey);

      toast.success(
        isEdit ? BLOG_CONTENT.toast.updated : BLOG_CONTENT.toast.created,
      );

      router.push(BLOG_PATH);
    });
  };

  return (
    <Card className="p-4 md:p-6">
      <Form<PostFormValues>
        onSubmit={handleSubmit}
        defaultValues={{
          titleAr: post?.titleAr ?? "",
          titleEn: post?.titleEn ?? "",
          slugAr: post?.slugAr ?? "",
          slugEn: post?.slugEn ?? "",
          excerptAr: post?.excerptAr ?? "",
          excerptEn: post?.excerptEn ?? "",
          categoryId: post?.categoryId ?? "",
          tagIds: post?.tagIds ?? [],
          status: post?.status ?? "DRAFT",
          publishedAt: toLocalInputValue(post?.publishedAt ?? null),
          featured: post?.featured ?? false,
          seoTitleAr: post?.seoTitleAr ?? "",
          seoTitleEn: post?.seoTitleEn ?? "",
          seoDescriptionAr: post?.seoDescriptionAr ?? "",
          seoDescriptionEn: post?.seoDescriptionEn ?? "",
          keywordsAr: post?.keywordsAr ?? "",
          keywordsEn: post?.keywordsEn ?? "",
          posterTitleAr: post?.posterTitleAr ?? "",
          posterTitleEn: post?.posterTitleEn ?? "",
          posterTextAr: post?.posterTextAr ?? "",
          posterTextEn: post?.posterTextEn ?? "",
          posterTemplate: post?.posterTemplate ?? "MINIMAL",
          posterThemeColor:
            post?.posterThemeColor ?? DEFAULT_POSTER_THEME_COLOR,
        }}
        className="flex flex-col gap-6"
      >
        <DraftAutosave
          draftKey={draftKey}
          contentAr={blocksAr.blocks}
          contentEn={blocksEn.blocks}
          onRestore={handleRestore}
        />

        {error && (
          <div
            role="alert"
            className="border-2 border-danger/30 bg-danger/10 p-3 text-sm font-medium text-danger"
          >
            {error}
          </div>
        )}

        <AiPanel
          locale={contentLocale}
          blocksAr={blocksAr}
          blocksEn={blocksEn}
          options={options}
          initialPrompt={initialPrompt}
        />

        <PosterGenerator
          ref={posterRef}
          locale={contentLocale}
          contentAr={blocksAr.blocks}
          contentEn={blocksEn.blocks}
          hasExistingCover={Boolean(post?.cover?.url) && !removeImage}
        />

        <PostTextFields isEdit={isEdit} />

        <section className="flex flex-col gap-4 border-t border-border pt-6">
          <div className="flex flex-col gap-1">
            <h2 className="text-sm font-semibold text-primary">
              {content.contentSection}
            </h2>

            <p className="text-xs leading-6 text-muted-foreground">
              {content.contentHint}
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <Tabs<Locale>
              label={content.contentTabsLabel}
              value={contentLocale}
              onChange={handleLocaleChange}
              items={[
                { value: "ar", label: content.contentAr },
                { value: "en", label: content.contentEn },
              ]}
            />

            <CopyContentButton
              from={contentLocale}
              blocksAr={blocksAr}
              blocksEn={blocksEn}
            />
          </div>

          {contentLocale === "ar" ? (
            <ContentBuilder key="ar" locale="ar" state={blocksAr} />
          ) : (
            <ContentBuilder key="en" locale="en" state={blocksEn} />
          )}

          <PostAutoFill
            contentAr={blocksAr.blocks}
            contentEn={blocksEn.blocks}
          />
        </section>

        <PostPublishingFields options={options} />

        <div className="flex flex-col gap-2 border-t border-border pt-6">
          <ImageInput<PostFormValues>
            name="cover"
            label={content.cover}
            className="w-full max-w-xs"
            accept={IMAGE_ACCEPT}
            defaultPreview={post?.cover?.url}
            chooseLabel={content.coverChoose}
            removeLabel={content.coverRemove}
            rules={coverRules}
            onValueChange={(file) => setRemoveImage(file === null)}
          />

          <p className="text-xs leading-6 text-muted-foreground">
            {content.coverHint}
          </p>
        </div>

        <PostSeoFields />

        <div className="flex flex-wrap items-center justify-end gap-3 border-t border-border pb-1.5 pe-1.5 pt-5">
          <Link
            href={BLOG_PATH}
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
