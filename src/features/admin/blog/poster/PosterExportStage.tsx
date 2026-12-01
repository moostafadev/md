"use client";

import { useImperativeHandle, useRef } from "react";
import type { Ref } from "react";
import { useFormContext, useWatch } from "react-hook-form";

import {
  DEFAULT_POSTER_THEME_COLOR,
  POSTER_SIZE,
  PosterRenderer,
  getPosterFontFamily,
  getPosterLabels,
} from "@/shared/blog/poster";
import type { PosterTemplateKey } from "@/shared/blog/poster";
import type { Locale } from "@/shared/i18n/config";
import { useTheme } from "@/shared/theme/context";

import type { PostFormValues } from "../types";
import { exportPosterBlob } from "./export";
import { buildPosterPreview } from "./preview";
import type { PosterStageHandle } from "./types";

const LOCALES: readonly Locale[] = ["ar", "en"];

export function PosterExportStage({ ref }: { ref: Ref<PosterStageHandle> }) {
  const { control } = useFormContext<PostFormValues>();
  const { resolvedTheme } = useTheme();
  const arFrame = useRef<HTMLDivElement>(null);
  const enFrame = useRef<HTMLDivElement>(null);

  const [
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

  const frames = { ar: arFrame, en: enFrame };
  const template: PosterTemplateKey = templateValue ?? "MINIMAL";
  const themeColor = themeColorValue ?? DEFAULT_POSTER_THEME_COLOR;

  const source = {
    titleAr,
    titleEn,
    excerptAr,
    excerptEn,
    posterTitleAr,
    posterTitleEn,
    posterTextAr,
    posterTextEn,
  };

  useImperativeHandle(
    ref,
    () => ({
      capture: (locale) => {
        const element = frames[locale].current;

        if (!element) {
          return Promise.reject(new Error("Poster stage is not mounted"));
        }

        return exportPosterBlob(element, locale);
      },
    }),
    [],
  );

  return (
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
      {LOCALES.map((locale) => (
        <div
          key={locale}
          ref={frames[locale]}
          dir={locale === "ar" ? "rtl" : "ltr"}
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: POSTER_SIZE.width,
            height: POSTER_SIZE.height,
          }}
        >
          <PosterRenderer
            template={template}
            fontFamily={getPosterFontFamily(locale)}
            {...buildPosterPreview(source, locale, resolvedTheme, themeColor)}
            labels={getPosterLabels(locale)}
          />
        </div>
      ))}
    </div>
  );
}
