"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ComponentProps } from "react";

import { defaultLocale, isLocale, type Locale } from "./config";
import { getPath } from "./path";

type LocaleLinkProps = Omit<ComponentProps<typeof Link>, "href"> & {
  href: string;
  locale?: Locale;
};

type AnchorLinkProps = Omit<
  Omit<LocaleLinkProps, "href">,
  "prefetch" | "replace" | "scroll" | "onNavigate"
>;

function getAnchorProps(
  props: Omit<LocaleLinkProps, "href">,
): AnchorLinkProps {
  const anchorProps = { ...props };

  delete anchorProps.prefetch;
  delete anchorProps.replace;
  delete anchorProps.scroll;
  delete anchorProps.onNavigate;

  return anchorProps;
}

export function LocaleLink({ href, locale, ...props }: LocaleLinkProps) {
  const pathname = usePathname();
  const currentLocale = pathname.split("/")[1];

  const activeLocale =
    locale ?? (isLocale(currentLocale) ? currentLocale : defaultLocale);

  const target = getPath(activeLocale, href);

  if (locale !== undefined && locale !== currentLocale) {
    const anchorProps = getAnchorProps(props);

    return <a href={target} hrefLang={locale} lang={locale} {...anchorProps} />;
  }

  return <Link href={target} {...props} />;
}
