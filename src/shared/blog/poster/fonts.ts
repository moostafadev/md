import type { Locale } from "@/shared/i18n/config";

const WEIGHTS = [400, 700] as const;
const FAMILIES: Record<Locale, string[]> = {
  ar: ["IBM Plex Sans Arabic", "Space Grotesk"],
  en: ["Space Grotesk"],
};
const TTF_UA =
  "Mozilla/5.0 (Macintosh; U; Intel Mac OS X 10_6_8; de-at) AppleWebKit/533.21.1 (KHTML, like Gecko) Version/5.0.5 Safari/533.21.1";
const FONT_SRC_PATTERN =
  /src:\s*url\((.+?)\)\s*format\(['"]?(?:truetype|opentype|woff)['"]?\)/i;

const cache = new Map<string, Promise<ArrayBuffer>>();

async function fetchFont(family: string, weight: number): Promise<ArrayBuffer> {
  const response = await fetch(
    `https://fonts.googleapis.com/css2?family=${encodeURIComponent(family)}:wght@${weight}&display=swap`,
    { headers: { "User-Agent": TTF_UA } },
  );

  if (!response.ok) throw new Error(`Failed to load font CSS for ${family}`);

  const match = (await response.text()).match(FONT_SRC_PATTERN);

  if (!match) throw new Error(`Failed to resolve font ${family} ${weight}`);

  const file = await fetch(match[1]);

  if (!file.ok) throw new Error(`Failed to download font ${family} ${weight}`);

  return file.arrayBuffer();
}

function loadFont(family: string, weight: number): Promise<ArrayBuffer> {
  const key = `${family}-${weight}`;
  const cached = cache.get(key);

  if (cached) return cached;

  const promise = fetchFont(family, weight).catch((error) => {
    cache.delete(key);
    throw error;
  });

  cache.set(key, promise);

  return promise;
}

export async function loadPosterFonts(locale: Locale) {
  return Promise.all(
    FAMILIES[locale].flatMap((family) =>
      WEIGHTS.map(async (weight) => ({
        name: family,
        data: await loadFont(family, weight),
        weight,
        style: "normal" as const,
      })),
    ),
  );
}

export function getPosterFontFamily(locale: Locale): string {
  return `${FAMILIES[locale]
    .map((family) => `"${family}"`)
    .join(", ")}, sans-serif`;
}

export function getPosterFontFamilies(locale: Locale): string[] {
  return FAMILIES[locale];
}
