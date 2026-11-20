import { Logo } from "@/components/custom/logo";
import { ThemeToggle } from "@/features/theme/components";
import { getT } from "@/shared/i18n/dictionaries";
import { LocaleLink } from "@/shared/i18n/navigation";

import { NAV_ITEMS } from "./constants";
import { DesktopNav } from "./DesktopNav";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { MobileNav } from "./MobileNav";
import type { HeaderProps } from "./types";

export function Header({ locale }: HeaderProps) {
  const t = getT(locale);

  const items = NAV_ITEMS.map(({ key, href }) => ({
    key,
    href,
    label: t.common[key],
  }));

  return (
    <>
      <header className="sticky top-0 z-40 w-full border-b border-border bg-background/85 backdrop-blur-md">
        <div className="container flex h-14 items-center justify-between md:grid md:h-16 md:grid-cols-[1fr_auto_1fr]">
          <LocaleLink
            href="/"
            aria-label={t.common.home}
            className="justify-self-start"
          >
            <Logo size="md" />
          </LocaleLink>

          <DesktopNav
            items={items}
            locale={locale}
            label={t.common.mainNavigation}
          />

          <div className="flex items-center gap-2 justify-self-end">
            <LanguageSwitcher locale={locale} />

            <ThemeToggle />
          </div>
        </div>
      </header>

      <MobileNav
        items={items}
        locale={locale}
        label={t.common.mainNavigation}
      />
    </>
  );
}
