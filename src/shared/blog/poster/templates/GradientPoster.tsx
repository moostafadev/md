import {
  getPosterAccentTextColor,
  getPosterPalette,
  posterColorWithAlpha,
  type PosterTemplateComponentProps,
} from "../types";
import { getPosterFontFamily } from "../fonts";
import { borderStart, paddingStartEnd } from "../direction";

export function GradientPoster({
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
        gap: "28px",
        padding: "126px 72px 48px",
        backgroundColor: palette.canvas,
        color: palette.foreground,
        direction: isRtl ? "rtl" : "ltr",
        fontFamily: fontFamily ?? getPosterFontFamily(locale),
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          borderBottom: `2px solid ${posterColorWithAlpha(themeColor, 0.6)}`,
          paddingBottom: "20px",
          color: palette.mutedSoft,
          fontSize: "18px",
        }}
      >
        {category ? (
          <span
            style={{
              maxWidth: "65%",
              overflow: "hidden",
              color: accentTextColor,
              fontWeight: 700,
              textOverflow: "ellipsis",
              whiteSpace: "nowrap",
            }}
          >
            {category}
          </span>
        ) : (
          <span />
        )}
        <span>{date}</span>
      </div>

      <div
        style={{
          display: "flex",
          boxSizing: "border-box",
          flex: 1,
          minHeight: 0,
          alignItems: "center",
          overflow: "hidden",
          ...borderStart(isRtl, `12px solid ${themeColor}`),
          backgroundColor: posterColorWithAlpha(
            themeColor,
            appearance === "dark" ? 0.08 : 0.07,
          ),
          ...paddingStartEnd(isRtl, "36px", "24px"),
        }}
      >
        <div
          style={{
            margin: 0,
            overflow: "hidden",
            fontSize: "64px",
            fontWeight: 700,
            lineHeight: 1.15,
            color: palette.foreground,
            textAlign: isRtl ? "right" : "left",
            wordBreak: "break-word",
            display: "-webkit-box",
            WebkitBoxOrient: "vertical",
            WebkitLineClamp: 3,
          }}
        >
          {title}
        </div>
      </div>

      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "32px",
          borderTop: `1px solid ${posterColorWithAlpha(themeColor, 0.48)}`,
          paddingTop: "20px",
          color: palette.mutedSoft,
          fontSize: "18px",
        }}
      >
        <span style={{ color: accentTextColor, fontWeight: 700 }}>
          {labels.readMore} {isRtl ? "←" : "→"}
        </span>
        {text ? (
          <span
            style={{
              flex: 1,
              minWidth: 0,
              maxWidth: "65%",
              overflow: "hidden",
              color: palette.muted,
              fontSize: "21px",
              lineHeight: 1.5,
              textAlign: isRtl ? "right" : "left",
              wordBreak: "break-word",
              display: "-webkit-box",
              WebkitBoxOrient: "vertical",
              WebkitLineClamp: 2,
            }}
          >
            {text}
          </span>
        ) : null}
      </div>
    </div>
  );
}
