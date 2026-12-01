import type { CSSProperties } from "react";

export function borderStart(isRtl: boolean, value: string): CSSProperties {
  return isRtl ? { borderRight: value } : { borderLeft: value };
}

export function marginStartAuto(isRtl: boolean): CSSProperties {
  return isRtl ? { marginRight: "auto" } : { marginLeft: "auto" };
}

export function paddingStartEnd(
  isRtl: boolean,
  start: string,
  end: string,
): CSSProperties {
  return isRtl
    ? { paddingRight: start, paddingLeft: end }
    : { paddingLeft: start, paddingRight: end };
}

export function textFlow(isRtl: boolean): CSSProperties {
  return {
    direction: isRtl ? "rtl" : "ltr",
    textAlign: isRtl ? "right" : "left",
    wordBreak: isRtl ? "normal" : "break-word",
  };
}
