import {
  getPosterAccentTextColor,
  getPosterPalette,
  posterColorWithAlpha,
  type PosterTemplateComponentProps,
} from "../types";
import { getPosterFontFamily } from "../fonts";

export function MinimalPoster({
  title,
  text,
  category,
  date,
  locale,
  labels,
  fontFamily,
  appearance = "light",
  themeColor,
}: PosterTemplateComponentProps) {
  const isRtl = locale === "ar";
  const palette = getPosterPalette(appearance);
  const accentTextColor = getPosterAccentTextColor(themeColor, appearance);

  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        boxSizing: "border-box",
        display: "flex",
        flexDirection: "column",
        gap: "24px",
        padding: "126px 56px 32px",
        backgroundColor: palette.canvas,
        color: palette.foreground,
        direction: isRtl ? "rtl" : "ltr",
        fontFamily: fontFamily ?? getPosterFontFamily(locale),
      }}
    >
      <div
        style={{
          display: "flex",
          boxSizing: "border-box",
          alignItems: "center",
          minHeight: "160px",
          padding: "32px 40px",
          border: `2px solid ${themeColor}`,
          backgroundColor: posterColorWithAlpha(
            themeColor,
            appearance === "dark" ? 0.16 : 0.08,
          ),
        }}
      >
        <div
          style={{
            width: "100%",
            margin: 0,
            overflow: "hidden",
            color: accentTextColor,
            fontSize: "52px",
            fontWeight: 700,
            lineHeight: 1.25,
            textAlign: isRtl ? "right" : "left",
            direction: isRtl ? "rtl" : "ltr",
            wordBreak: "break-word",
            display: "-webkit-box",
            WebkitBoxOrient: "vertical",
            WebkitLineClamp: 2,
          }}
        >
          {title}
        </div>
      </div>

      <div
        style={{
          display: "flex",
          flex: 1,
          minHeight: 0,
          flexDirection: "column",
          justifyContent: "center",
          gap: "16px",
          padding: "0 8px",
        }}
      >
        {category ? (
          <span
            style={{
              alignSelf: isRtl ? "flex-end" : "flex-start",
              color: accentTextColor,
              fontSize: "20px",
              fontWeight: 700,
            }}
          >
            {category}
          </span>
        ) : null}
        {text ? (
          <div
            style={{
              margin: 0,
              overflow: "hidden",
              color: palette.muted,
              fontSize: "25px",
              lineHeight: 1.65,
              textAlign: isRtl ? "right" : "left",
              direction: isRtl ? "rtl" : "ltr",
              wordBreak: "break-word",
              display: "-webkit-box",
              WebkitBoxOrient: "vertical",
              WebkitLineClamp: 3,
            }}
          >
            {text}
          </div>
        ) : null}
      </div>

      <div
        style={{
          display: "flex",
          gap: "24px",
          alignItems: "center",
        }}
      >
        <span
          style={{
            display: "flex",
            flex: 1,
            minHeight: "86px",
            alignItems: "center",
            justifyContent: "center",
            backgroundColor: palette.surfaceAlt,
            color: palette.muted,
            fontSize: "20px",
            fontWeight: 600,
          }}
        >
          {date}
        </span>
        <span
          style={{
            display: "flex",
            flex: 1,
            minHeight: "86px",
            alignItems: "center",
            justifyContent: "center",
            backgroundColor: posterColorWithAlpha(themeColor, 0.12),
            color: accentTextColor,
            fontSize: "20px",
            fontWeight: 700,
          }}
        >
          {labels.readMore} {isRtl ? "←" : "→"}
        </span>
      </div>
    </div>
  );
}
