import { Logo } from "@/components/custom/logo";
import { ButtonLink } from "@/components/custom/button";
import { SocialLinks } from "@/components/custom/social-links";
import { NAV_ITEMS } from "@/components/layout/header/constants";
import type { SocialLink } from "@/constants/social";
import { getT } from "@/shared/i18n/dictionaries";
import { LocaleLink } from "@/shared/i18n/navigation";
import { ArrowUpRight } from "lucide-react";

import type { FooterProps } from "./types";

export function Footer({ locale }: FooterProps) {
  const t = getT(locale);
  const year = 2026;
  const socialLinks: SocialLink[] = [
    {
      platform: "github",
      url: "https://github.com/moostafadev",
      label: "GitHub",
    },
    {
      platform: "linkedin",
      url: "https://www.linkedin.com/in/mostafa4dev",
      label: "LinkedIn",
    },
    {
      platform: "x",
      url: "https://x.com/moostafa4dev",
      label: "X",
    },
  ];

  return (
    <footer className="mt-auto border-t border-[#303644] bg-[#111318] text-[#f1f3f6]">
      <div className="container">
        <div className="grid gap-10 py-12 md:grid-cols-[1.3fr_0.7fr_0.7fr_0.9fr] md:py-16">
          <div className="max-w-md">
            <LocaleLink
              href="/"
              aria-label={t.common.home}
              className="inline-flex text-white"
            >
              <Logo size="lg" />
            </LocaleLink>

            <p className="mt-5 text-sm leading-7 text-[#aab0ba]">
              {t.common.footerDescription}
            </p>
          </div>

          <nav aria-label={t.common.footerNavigation}>
            <h2 className="mb-5 text-sm font-semibold text-white">
              {t.common.mainNavigation}
            </h2>
            <ul className="grid gap-3">
              {NAV_ITEMS.map(({ key, href }) => (
                <li key={key}>
                  <LocaleLink
                    href={href}
                    className="text-sm text-[#aab0ba] transition-colors hover:text-white"
                  >
                    {t.common[key]}
                  </LocaleLink>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label={t.common.legalNavigation}>
            <h2 className="mb-5 text-sm font-semibold text-white">
              {t.common.legalNavigation}
            </h2>
            <ul className="grid gap-3">
              <li>
                <LocaleLink
                  href="/privacy"
                  className="text-sm text-[#aab0ba] transition-colors hover:text-white"
                >
                  {t.common.privacyPolicy}
                </LocaleLink>
              </li>
              <li>
                <LocaleLink
                  href="/terms"
                  className="text-sm text-[#aab0ba] transition-colors hover:text-white"
                >
                  {t.common.termsOfUse}
                </LocaleLink>
              </li>
              <li>
                <LocaleLink
                  href="/cookies"
                  className="text-sm text-[#aab0ba] transition-colors hover:text-white"
                >
                  {t.common.cookiePolicy}
                </LocaleLink>
              </li>
            </ul>
          </nav>

          <div>
            <h2 className="mb-5 text-sm font-semibold text-white">
              {t.common.getInTouch}
            </h2>
            <p className="mb-5 max-w-xs text-sm leading-7 text-[#aab0ba]">
              {t.contact.description}
            </p>
            <ButtonLink
              href="/contact"
              color="MAIN"
              size="sm"
              shadow
              className="mb-1.5 me-1.5"
            >
              {t.common.getInTouch}
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </ButtonLink>

            <SocialLinks
              links={socialLinks}
              size="md"
              variant="dark"
              className="mt-6"
            />
          </div>
        </div>
      </div>
      <div className="border-t border-[#303644]">
        <div className="container text-xs text-[#858d99] justify-between flex min-h-12 items-center gap-1">
          <p>
            © {year} {t.common.copyrightName}
          </p>
          <p>{t.common.allRightsReserved}</p>
        </div>
      </div>
    </footer>
  );
}
