"use client";

import { useState, useTransition } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

import { Button, getButtonClassName } from "@/components/custom/button";
import { Card } from "@/components/custom/card";
import { Form } from "@/components/custom/form";
import { Input } from "@/components/custom/input";
import { Switch } from "@/components/custom/switch";
import { TagInput } from "@/components/custom/tag-input";
import { Textarea } from "@/components/custom/textarea";
import { getTextRules } from "@/features/admin/services/lib";
import { useToast } from "@/providers/toast";
import { PROJECT_LIMITS } from "@/shared/projects/constants";

import { createProjectAction, updateProjectAction } from "../actions";
import { PROJECTS_PATH } from "../constants";
import { PROJECTS_CONTENT } from "../content";
import { useProjectImages } from "../hooks/useProjectImages";
import { getUrlRules, toImageDrafts, toProjectFormData } from "../lib";
import type { ProjectFormProps, ProjectFormValues } from "../types";
import { ProjectImagesInput } from "./ProjectImagesInput";
import { ProjectSeoFields } from "./ProjectSeoFields";

export function ProjectForm({ project }: ProjectFormProps) {
  const content = PROJECTS_CONTENT.form;
  const router = useRouter();
  const { toast } = useToast();
  const [error, setError] = useState<string>();
  const [pending, startTransition] = useTransition();
  const initial = toImageDrafts(project?.images ?? []);
  const gallery = useProjectImages(initial.drafts, initial.mainKey);
  const isEdit = Boolean(project);

  const titleRules = getTextRules(PROJECT_LIMITS.title, {
    required: content.required,
    length: content.titleLength,
  });

  const descriptionRules = getTextRules(PROJECT_LIMITS.description, {
    required: content.required,
    length: content.descriptionLength,
  });

  const urlRules = getUrlRules(content.invalidUrl);

  const handleSubmit = (values: ProjectFormValues) => {
    setError(undefined);

    startTransition(async () => {
      const data = toProjectFormData(values, gallery.images, gallery.mainKey);
      const result = project
        ? await updateProjectAction(project.id, data)
        : await createProjectAction(data);

      if (!result.ok) {
        setError(result.message);
        return;
      }

      toast.success(
        isEdit
          ? PROJECTS_CONTENT.toast.updated
          : PROJECTS_CONTENT.toast.created,
      );
      router.push(PROJECTS_PATH);
    });
  };

  return (
    <Card className="p-4 md:p-6">
      <Form<ProjectFormValues>
        onSubmit={handleSubmit}
        defaultValues={{
          titleAr: project?.titleAr ?? "",
          titleEn: project?.titleEn ?? "",
          descriptionAr: project?.descriptionAr ?? "",
          descriptionEn: project?.descriptionEn ?? "",
          techs: project?.techs.join(", ") ?? "",
          githubUrl: project?.githubUrl ?? "",
          previewUrl: project?.previewUrl ?? "",
          seoTitleAr: project?.seoTitleAr ?? "",
          seoTitleEn: project?.seoTitleEn ?? "",
          seoDescriptionAr: project?.seoDescriptionAr ?? "",
          seoDescriptionEn: project?.seoDescriptionEn ?? "",
          keywordsAr: project?.keywordsAr ?? "",
          keywordsEn: project?.keywordsEn ?? "",
          active: project?.active ?? true,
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

            <Input<ProjectFormValues>
              name="titleAr"
              label={content.titleAr}
              placeholder={content.titleArPlaceholder}
              rules={titleRules}
            />

            <Textarea<ProjectFormValues>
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

            <Input<ProjectFormValues>
              name="titleEn"
              dir="ltr"
              label={content.titleEn}
              placeholder={content.titleEnPlaceholder}
              rules={titleRules}
            />

            <Textarea<ProjectFormValues>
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

          <div className="flex flex-col gap-2">
            <TagInput<ProjectFormValues>
              name="techs"
              dir="ltr"
              label={content.techs}
              placeholder={content.techsPlaceholder}
              limitLabel={content.techsLimit}
              removeLabel={content.techsRemove}
              maxTags={PROJECT_LIMITS.techs.count}
              maxTagLength={PROJECT_LIMITS.techs.tagMax}
              rules={{ required: content.required }}
            />
            <p className="text-xs leading-6 text-muted-foreground">
              {content.techsHint.replace(
                "{max}",
                String(PROJECT_LIMITS.techs.count),
              )}
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <Input<ProjectFormValues>
              name="githubUrl"
              dir="ltr"
              label={content.github}
              placeholder={content.githubPlaceholder}
              rules={urlRules}
            />

            <Input<ProjectFormValues>
              name="previewUrl"
              dir="ltr"
              label={content.preview}
              placeholder={content.previewPlaceholder}
              rules={urlRules}
            />
          </div>

          <p className="text-xs leading-6 text-muted-foreground">
            {content.linksHint}
          </p>
        </section>

        <ProjectSeoFields />

        <div className="border-t border-border pt-6">
          <ProjectImagesInput
            images={gallery.images}
            mainKey={gallery.mainKey}
            onAdd={gallery.add}
            onRemove={gallery.remove}
            onSelectMain={gallery.selectMain}
          />
        </div>

        <Switch<ProjectFormValues> name="active" label={content.active} />

        <div className="flex flex-wrap items-center justify-end gap-3 border-t border-border pb-1.5 pe-1.5 pt-5">
          <Link
            href={PROJECTS_PATH}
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
