import { createElement } from "react";
import { ImageResponse } from "next/og";

import { getPosterRecord } from "@/server/blog/poster";
import { decodeSlug } from "@/shared/blog/slug";
import {
  POSTER_SIZE,
  PosterRenderer,
  getPosterLabels,
  loadPosterFonts,
  parsePosterAppearance,
} from "@/shared/blog/poster";
import { isLocale } from "@/shared/i18n/config";

type RouteContext = {
  params: Promise<{ locale: string; slug: string }>;
};

const IMMUTABLE_CACHE =
  "public, max-age=31536000, s-maxage=31536000, immutable";
const REVALIDATE_CACHE =
  "public, max-age=300, s-maxage=3600, stale-while-revalidate=86400";
const MISSING_CACHE = "public, max-age=60, s-maxage=60";
const ERROR_CACHE = "no-store";

function respond(status: number, message: string, cacheControl: string) {
  return new Response(message, {
    status,
    headers: { "Cache-Control": cacheControl },
  });
}

function failure(stage: string, error: unknown) {
  console.error(`Poster ${stage} failed`, error);

  const detail =
    process.env.NODE_ENV === "production"
      ? "Poster unavailable"
      : `Poster ${stage} failed: ${
          error instanceof Error
            ? (error.stack ?? error.message)
            : String(error)
        }`;

  return respond(500, detail, ERROR_CACHE);
}

export async function GET(request: Request, { params }: RouteContext) {
  const { locale, slug } = await params;

  if (!isLocale(locale)) return respond(404, "Not found", MISSING_CACHE);

  const { searchParams } = new URL(request.url);
  const appearance = parsePosterAppearance(searchParams.get("appearance"));
  const versioned = searchParams.has("v");

  const record = await getPosterRecord(locale, decodeSlug(slug));

  if (!record) return respond(404, "Not found", MISSING_CACHE);

  let fonts: Awaited<ReturnType<typeof loadPosterFonts>>;

  try {
    fonts = await loadPosterFonts(locale);
  } catch (error) {
    return failure("fonts", error);
  }

  try {
    const image = new ImageResponse(
      createElement(PosterRenderer, {
        template: record.template,
        title: record.title,
        text: record.text,
        category: record.category,
        date: record.date,
        locale,
        labels: getPosterLabels(locale),
        themeColor: record.themeColor,
        appearance,
      }),
      { ...POSTER_SIZE, fonts },
    );

    const buffer = await image.arrayBuffer();

    return new Response(buffer, {
      headers: {
        "Content-Type": "image/png",
        "Cache-Control": versioned ? IMMUTABLE_CACHE : REVALIDATE_CACHE,
      },
    });
  } catch (error) {
    return failure("render", error);
  }
}
