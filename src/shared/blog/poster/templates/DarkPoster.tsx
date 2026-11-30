import {
  getPosterAccentTextColor,
  getPosterPalette,
  posterColorWithAlpha,
  type PosterTemplateComponentProps,
} from "../types";
import { getPosterFontFamily } from "../fonts";
import { borderStart, marginStartAuto } from "../direction";

export function DarkPoster({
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
        justifyContent: "space-between",
        padding: "126px 72px 48px",
        backgroundColor: palette.deepCanvas,
        color: palette.foreground,
        direction: isRtl ? "rtl" : "ltr",
        fontFamily: fontFamily ?? getPosterFontFamily(locale),
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "18px",
          color: palette.mutedSoft,
          fontSize: "18px",
        }}
      >
        <span
          style={{
            width: "10px",
            height: "34px",
            backgroundColor: themeColor,
          }}
        />
        <span>{category ?? labels.siteName}</span>
        <span style={marginStartAuto(isRtl)}>{date}</span>
      </div>

      <div
        style={{
          display: "flex",
          boxSizing: "border-box",
          flex: 1,
          minHeight: 0,
          flexDirection: "column",
          justifyContent: "center",
          gap: "24px",
          overflow: "hidden",
          backgroundColor: palette.surface,
          ...borderStart(
            isRtl,
            `4px solid ${posterColorWithAlpha(themeColor, 0.72)}`,
          ),
          padding: "24px",
        }}
      >
        <div
          style={{
            margin: 0,
            overflow: "hidden",
            fontSize: "72px",
            fontWeight: 700,
            lineHeight: 1.15,
            color: palette.foreground,
            textAlign: isRtl ? "right" : "left",
            wordBreak: "break-word",
            display: "-webkit-box",
            WebkitBoxOrient: "vertical",
            WebkitLineClamp: 2,
          }}
        >
          {title}
        </div>
        {text ? (
          <div
            style={{
              margin: 0,
              overflow: "hidden",
              color: palette.muted,
              fontSize: "24px",
              lineHeight: 1.5,
              textAlign: isRtl ? "right" : "left",
              wordBreak: "break-word",
              display: "-webkit-box",
              WebkitBoxOrient: "vertical",
              WebkitLineClamp: 2,
            }}
          >
            {text}
          </div>
        ) : null}
      </div>

      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          borderTop: `1px solid ${posterColorWithAlpha(themeColor, 0.42)}`,
          paddingTop: "20px",
          color: palette.mutedSoft,
          fontSize: "18px",
        }}
      >
        <span>{labels.siteName}</span>
        <span style={{ color: accentTextColor, fontWeight: 700 }}>
          {labels.readMore} {isRtl ? "←" : "→"}
        </span>
      </div>
    </div>
  );
}
