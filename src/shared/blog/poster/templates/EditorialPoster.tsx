import {
  getPosterAccentTextColor,
  getPosterPalette,
  posterColorWithAlpha,
  type PosterTemplateComponentProps,
} from "../types";
import { getPosterFontFamily } from "../fonts";
import { borderStart, textFlow } from "../direction";

export function EditorialPoster({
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
        gap: "18px",
        padding: "126px 72px 40px",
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
          flexShrink: 0,
          borderBottom: `1px solid ${posterColorWithAlpha(themeColor, 0.45)}`,
          paddingBottom: "12px",
          color: palette.mutedSoft,
          fontSize: "18px",
          lineHeight: 1.4,
        }}
      >
        <span
          style={{
            flex: "1 1 auto",
            minWidth: 0,
            maxWidth: "70%",
            overflow: "hidden",
            color: accentTextColor,
            fontWeight: 700,
            textOverflow: "ellipsis",
            whiteSpace: "nowrap",
          }}
        >
          {category ?? labels.siteName}
        </span>
        <span style={{ flexShrink: 0, whiteSpace: "nowrap" }}>{date}</span>
      </div>

      <div
        style={{
          display: "flex",
          boxSizing: "border-box",
          flex: 1,
          minHeight: 0,
          alignItems: "center",
          overflow: "hidden",
          ...borderStart(isRtl, `10px solid ${themeColor}`),
          backgroundColor: palette.surface,
          padding: "24px 32px",
        }}
      >
        <div
          style={{
            margin: 0,
            overflow: "hidden",
            color: palette.foreground,
            fontSize: "58px",
            fontWeight: 700,
            lineHeight: 1.1,
            ...textFlow(isRtl),
            display: "-webkit-box",
            WebkitLineClamp: 3,
            WebkitBoxOrient: "vertical",
          }}
        >
          {title}
        </div>
      </div>

      {text ? (
        <div
          style={{
            margin: 0,
            overflow: "hidden",
            color: palette.muted,
            fontSize: "20px",
            lineHeight: 1.5,
            ...textFlow(isRtl),
            display: "-webkit-box",
            WebkitLineClamp: 2,
            WebkitBoxOrient: "vertical",
          }}
        >
          {text}
        </div>
      ) : null}

      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          flexShrink: 0,
          borderTop: `1px solid ${posterColorWithAlpha(themeColor, 0.35)}`,
          paddingTop: "12px",
          color: palette.mutedSoft,
          fontSize: "16px",
        }}
      >
        <span>{labels.siteName}</span>
        <span
          style={{
            display: "flex",
            alignItems: "center",
            flexShrink: 0,
            gap: "8px",
            color: accentTextColor,
            fontWeight: 700,
            whiteSpace: "nowrap",
          }}
        >
          {labels.readMore}
          <span aria-hidden="true">{isRtl ? "←" : "→"}</span>
        </span>
      </div>
    </div>
  );
}
