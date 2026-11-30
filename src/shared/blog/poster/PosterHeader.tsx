import { PosterLogo } from "./PosterLogo";
import {
  getPosterPalette,
  POSTER_HEADER_MARKER_COLORS,
  posterColorWithAlpha,
  type PosterAppearance,
} from "./types";

const LOGO_WIDTH = 150;
const LOGO_HEIGHT = 60;

export function PosterHeader({
  themeColor,
  appearance = "light",
}: {
  themeColor: string;
  appearance?: PosterAppearance;
}) {
  const palette = getPosterPalette(appearance);

  return (
    <header
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        display: "flex",
        width: "100%",
        height: "90px",
        boxSizing: "border-box",
        direction: "ltr",
        alignItems: "center",
        justifyContent: "space-between",
        borderBottom: `2px solid ${posterColorWithAlpha(themeColor, 0.55)}`,
        backgroundColor: palette.header,
        padding: "0 32px",
      }}
    >
      <PosterLogo
        width={LOGO_WIDTH}
        height={LOGO_HEIGHT}
        color={palette.headerForeground}
        slashColor={themeColor}
      />
      <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
        {POSTER_HEADER_MARKER_COLORS.map((color) => (
          <span
            key={color}
            style={{ width: 26, height: 26, backgroundColor: color }}
          />
        ))}
      </div>
    </header>
  );
}
