"use client";

import { useRef, useState, useTransition } from "react";
import { useFormContext, useWatch } from "react-hook-form";
import { Download, ImageIcon, RefreshCw, Sparkles } from "lucide-react";

import { Button } from "@/components/custom/button";
import { Tabs } from "@/components/custom/tabs";
import { useTheme } from "@/shared/theme/context";
import type { Block } from "@/shared/blog/blocks";
import {
  DEFAULT_POSTER_THEME_COLOR,
  POSTER_SIZE,
  PosterRenderer,
  formatPosterDate,
  getPosterFontFamily,
  getPosterLabels,
} from "@/shared/blog/poster";
import type { PosterTemplateKey } from "@/shared/blog/poster";
import type { Locale } from "@/shared/i18n/config";
import { generatePosterAction } from "../ai/poster-actions";
import {
  POSTER_GENERATOR_CONTENT,
  PosterFields,
  PosterPreviewFrame,
  PosterPreviewRenderer,
  PosterTemplatePicker,
  PosterThemeColorPicker,
  exportPosterPng,
  usePrimaryColor,
} from "../poster";
import type { PosterPreviewData } from "../poster";
import type { PostFormValues } from "../types";

type PosterGeneratorProps = {
  locale: Locale;
  contentAr: Block[];
  contentEn: Block[];
  hasExistingCover: boolean;
};

type PosterTextValues = Pick<
  PostFormValues,
  "posterTitleAr" | "posterTitleEn" | "posterTextAr" | "posterTextEn"
>;

export function PosterGenerator({
  locale,
  contentAr,
  contentEn,
  hasExistingCover,
}: PosterGeneratorProps) {
  const { control, getValues, setValue } = useFormContext<PostFormValues>();
  const { resolvedTheme } = useTheme();
  const primaryColor = usePrimaryColor();

  const [
    cover,
    titleAr,
    titleEn,
    excerptAr,
    excerptEn,
    posterTitleAr,
    posterTitleEn,
    posterTextAr,
    posterTextEn,
    templateValue,
    themeColorValue,
  ] = useWatch({
    control,
    name: [
      "cover",
      "titleAr",
      "titleEn",
      "excerptAr",
      "excerptEn",
      "posterTitleAr",
      "posterTitleEn",
      "posterTextAr",
      "posterTextEn",
      "posterTemplate",
      "posterThemeColor",
    ],
  });

  const [pendingApply, setPendingApply] = useState(false);
  const [selectedLocale, setSelectedLocale] = useState<Locale | null>(null);
  const [error, setError] = useState("");
  const [exporting, setExporting] = useState(false);
  const [pending, startTransition] = useTransition();
  const exportRef = useRef<HTMLDivElement>(null);
  const previousValues = useRef<PosterTextValues | null>(null);

  const template: PosterTemplateKey = templateValue ?? "MINIMAL";
  const themeColor = themeColorValue ?? DEFAULT_POSTER_THEME_COLOR;
  const labels = POSTER_GENERATOR_CONTENT[locale];
  const previewLocale = selectedLocale ?? locale;
  const isArabic = previewLocale === "ar";
  const hasCover = hasExistingCover || Boolean(cover?.length);

  const previewTitle =
    (isArabic ? posterTitleAr : posterTitleEn)?.trim() ||
    (isArabic ? titleAr : titleEn) ||
    "";

  const previewText =
    (isArabic ? posterTextAr : posterTextEn)?.trim() ||
    (isArabic ? excerptAr : excerptEn) ||
    "";

  const hasPreview = Boolean(previewTitle || previewText);

  const preview: PosterPreviewData = {
    title: previewTitle,
    text: previewText,
    category: null,
    date: formatPosterDate(new Date(), previewLocale),
    locale: previewLocale,
    appearance: resolvedTheme,
    themeColor,
  };

  const setPosterValues = (values: PosterTextValues) => {
    const options = { shouldDirty: true, shouldValidate: true };

    setValue("posterTitleAr", values.posterTitleAr, options);
    setValue("posterTitleEn", values.posterTitleEn, options);
    setValue("posterTextAr", values.posterTextAr, options);
    setValue("posterTextEn", values.posterTextEn, options);
  };

  const handleGenerate = () => {
    setError("");

    if (contentAr.length === 0 && contentEn.length === 0) {
      setError(labels.noContent);
      return;
    }

    const values = getValues();

    startTransition(async () => {
      const result = await generatePosterAction({
        titleAr: values.titleAr,
        titleEn: values.titleEn,
        contentAr,
        contentEn,
      });

      if (!result.ok) {
        setError(result.message || labels.error);
        return;
      }

      if (!previousValues.current) {
        previousValues.current = {
          posterTitleAr: getValues("posterTitleAr"),
          posterTitleEn: getValues("posterTitleEn"),
          posterTextAr: getValues("posterTextAr"),
          posterTextEn: getValues("posterTextEn"),
        };
      }

      setSelectedLocale(locale);
      setPosterValues(result.data);
      setPendingApply(true);
    });
  };

  const handleApply = () => {
    previousValues.current = null;
    setPendingApply(false);
    setError("");
  };

  const handleCancel = () => {
    if (previousValues.current) setPosterValues(previousValues.current);

    previousValues.current = null;
    setPendingApply(false);
  };

  const handleExport = async () => {
    if (!exportRef.current) return;

    setExporting(true);
    setError("");

    try {
      await exportPosterPng(
        exportRef.current,
        previewLocale,
        `article-poster-${template.toLowerCase()}-${previewLocale}.png`,
      );
    } catch (exportError) {
      console.error("Poster PNG export failed", exportError);
      setError(labels.exportError);
    } finally {
      setExporting(false);
    }
  };

  if (hasCover) return null;

  return (
    <section className="flex flex-col gap-4 border-t border-border pt-6">
      <div className="flex items-start gap-3">
        <div className="flex size-10 shrink-0 items-center justify-center bg-primary/10 text-primary">
          <ImageIcon aria-hidden="true" className="size-5" />
        </div>
        <div className="flex flex-col gap-1">
          <h2 className="flex items-center gap-2 text-sm font-semibold">
            {labels.title}
            <Sparkles aria-hidden="true" className="size-4 text-primary" />
          </h2>
          <p className="text-xs leading-6 text-muted-foreground">
            {labels.description}
          </p>
        </div>
      </div>

      <Button
        type="button"
        color="MAIN"
        shadow
        loading={pending}
        disabled={pending}
        onClick={handleGenerate}
      >
        {hasPreview ? (
          <RefreshCw aria-hidden="true" className="me-2 size-4" />
        ) : (
          <Sparkles aria-hidden="true" className="me-2 size-4" />
        )}
        {hasPreview ? labels.regenerate : labels.generate}
      </Button>

      {error && (
        <p role="alert" className="text-sm font-medium text-danger">
          {error}
        </p>
      )}

      <div className="flex flex-col gap-3">
        <h3 className="text-sm font-semibold">{labels.fields}</h3>
        <PosterFields />
      </div>

      {hasPreview ? (
        <div className="flex flex-col gap-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h3 className="text-sm font-semibold">{labels.preview}</h3>
            <Tabs<Locale>
              label={labels.preview}
              value={previewLocale}
              onChange={setSelectedLocale}
              items={[
                { value: "ar", label: labels.arabic },
                { value: "en", label: labels.english },
              ]}
            />
          </div>

          <div className="border border-border shadow-sm">
            <PosterPreviewFrame>
              <PosterPreviewRenderer template={template} {...preview} />
            </PosterPreviewFrame>
          </div>

          <PosterThemeColorPicker
            value={themeColor}
            primaryColor={primaryColor}
            label={labels.themeColor}
            names={labels.themeColors}
            onChange={(color) =>
              setValue("posterThemeColor", color, {
                shouldDirty: true,
                shouldValidate: true,
              })
            }
          />

          <div className="flex flex-col gap-3 border-t border-border pt-4">
            <PosterTemplatePicker
              value={template}
              onChange={(value) =>
                setValue("posterTemplate", value, { shouldDirty: true })
              }
              preview={preview}
            />
          </div>

          <div className="flex flex-wrap gap-3">
            <Button
              type="button"
              color="MAIN"
              shadow
              loading={exporting}
              disabled={exporting}
              onClick={handleExport}
            >
              <Download aria-hidden="true" className="me-2 size-4" />
              {exporting ? labels.exporting : labels.download}
            </Button>

            {pendingApply && (
              <>
                <Button
                  type="button"
                  color="MAIN"
                  variant="outline"
                  onClick={handleApply}
                >
                  {labels.apply}
                </Button>
                <Button
                  type="button"
                  color="NEUTRAL"
                  variant="outline"
                  onClick={handleCancel}
                >
                  {labels.cancel}
                </Button>
              </>
            )}
          </div>
        </div>
      ) : (
        <p className="text-xs text-muted-foreground">{labels.empty}</p>
      )}

      <div
        aria-hidden="true"
        style={{
          position: "fixed",
          top: 0,
          left: "-10000px",
          width: POSTER_SIZE.width,
          height: POSTER_SIZE.height,
          pointerEvents: "none",
        }}
      >
        <div
          ref={exportRef}
          dir={isArabic ? "rtl" : "ltr"}
          style={{ width: POSTER_SIZE.width, height: POSTER_SIZE.height }}
        >
          <PosterRenderer
            template={template}
            fontFamily={getPosterFontFamily(previewLocale)}
            {...preview}
            labels={getPosterLabels(previewLocale)}
          />
        </div>
      </div>
    </section>
  );
}
