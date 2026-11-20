import ar from "./translations/ar";
import en from "./translations/en";

import type { Locale } from "./config";

const dictionaries = { ar, en };

export function getT(locale: Locale) {
  return dictionaries[locale];
}
