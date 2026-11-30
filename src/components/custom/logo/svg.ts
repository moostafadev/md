import {
  D_PATH,
  M_PATH,
  SLASH_START_X,
  VB_H,
  VB_W,
  VB_X,
  VB_Y,
  VIEWBOX_H,
} from "./constants";

type LogoSvgColors = {
  color: string;
  slashColor: string;
};

const CLIP_ID = "md-logo-slash";

export function getLogoSvgDataUri({ color, slashColor }: LogoSvgColors) {
  const flip = `translate(0,${VIEWBOX_H}) scale(0.1,-0.1)`;
  const clipWidth = VB_X + VB_W - SLASH_START_X;

  const svg =
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${VB_X} ${VB_Y} ${VB_W} ${VB_H}">` +
    `<defs><clipPath id="${CLIP_ID}"><rect x="${SLASH_START_X}" y="${VB_Y}" width="${clipWidth}" height="${VB_H}"/></clipPath></defs>` +
    `<g transform="${flip}" fill="${color}" stroke="none"><path d="${M_PATH}"/><path d="${D_PATH}"/></g>` +
    `<g clip-path="url(#${CLIP_ID})"><path d="${M_PATH}" transform="${flip}" fill="${slashColor}" stroke="none"/></g>` +
    `</svg>`;

  return `data:image/svg+xml;base64,${btoa(svg)}`;
}
