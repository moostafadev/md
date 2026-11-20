import { usePathname } from "next/navigation";

import { getPath } from "@/shared/i18n/path";
import type { Locale } from "@/shared/i18n/config";

export function useIsActive(locale: Locale) {
  const pathname = usePathname();

  return (href: string) => {
    const target = getPath(locale, href);

    return pathname === target || pathname.startsWith(`${target}/`);
  };
}
