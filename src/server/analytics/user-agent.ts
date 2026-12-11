import { BOT_PATTERN } from "./constants";
import type { DeviceType, UserAgentInfo } from "./types";

const BROWSERS: [RegExp, string][] = [
  [/edg(e|a|ios)?\//i, "Edge"],
  [/opr\/|opera/i, "Opera"],
  [/samsungbrowser/i, "Samsung Internet"],
  [/firefox|fxios/i, "Firefox"],
  [/chrome|crios|chromium/i, "Chrome"],
  [/safari/i, "Safari"],
];

const SYSTEMS: [RegExp, string][] = [
  [/windows/i, "Windows"],
  [/iphone|ipad|ipod/i, "iOS"],
  [/android/i, "Android"],
  [/mac os x|macintosh/i, "macOS"],
  [/cros/i, "ChromeOS"],
  [/linux/i, "Linux"],
];

function matchFirst(list: [RegExp, string][], userAgent: string) {
  return list.find(([pattern]) => pattern.test(userAgent))?.[1] ?? null;
}

function getDevice(userAgent: string): DeviceType {
  if (/ipad|tablet|playbook|silk|android(?!.*mobile)/i.test(userAgent)) {
    return "tablet";
  }

  if (
    /mobi|iphone|ipod|android|blackberry|opera mini|iemobile/i.test(userAgent)
  ) {
    return "mobile";
  }

  return "desktop";
}

export const isBotUserAgent = (userAgent: string) =>
  BOT_PATTERN.test(userAgent);

export function parseUserAgent(userAgent: string): UserAgentInfo {
  return {
    device: getDevice(userAgent),
    browser: matchFirst(BROWSERS, userAgent),
    os: matchFirst(SYSTEMS, userAgent),
  };
}
