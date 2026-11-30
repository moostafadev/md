import {
  D_PATH,
  M_PATH,
  SLASH_START_X,
  VB_H,
  VB_W,
  VB_X,
  VB_Y,
  VIEWBOX_H,
} from "@/components/custom/logo";

type PosterLogoProps = {
  width: number;
  height: number;
  color: string;
  slashColor: string;
};

const FLIP = `translate(0,${VIEWBOX_H}) scale(0.1,-0.1)`;
const VIEW_BOX = `${VB_X} ${VB_Y} ${VB_W} ${VB_H}`;

export function PosterLogo({
  width,
  height,
  color,
  slashColor,
}: PosterLogoProps) {
  const slashLeft = Math.round(((SLASH_START_X - VB_X) / VB_W) * width);

  return (
    <div
      style={{
        position: "relative",
        display: "flex",
        width: `${width}px`,
        height: `${height}px`,
      }}
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width={width}
        height={height}
        viewBox={VIEW_BOX}
      >
        <g transform={FLIP} fill={color}>
          <path d={M_PATH} />
          <path d={D_PATH} />
        </g>
      </svg>

      <div
        style={{
          position: "absolute",
          top: 0,
          left: `${slashLeft}px`,
          display: "flex",
          width: `${width - slashLeft}px`,
          height: `${height}px`,
          overflow: "hidden",
        }}
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width={width}
          height={height}
          viewBox={VIEW_BOX}
          style={{ position: "absolute", top: 0, left: `${-slashLeft}px` }}
        >
          <g transform={FLIP} fill={slashColor}>
            <path d={M_PATH} />
          </g>
        </svg>
      </div>
    </div>
  );
}
