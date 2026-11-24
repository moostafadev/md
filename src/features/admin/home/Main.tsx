import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { getButtonClassName } from "@/components/custom/button";
import { Card } from "@/components/custom/card";
import { PageHeading } from "@/features/client/PageHeading";

import { ADMIN_CONTENT } from "../content";
import { ADMIN_NAV_ITEMS } from "../shell/constants";

export function AdminHomePage() {
  const content = ADMIN_CONTENT.home;
  const sections = ADMIN_NAV_ITEMS.filter((item) => item.key !== "home");

  return (
    <main className="flex flex-1 flex-col gap-3 md:gap-4">
      <PageHeading
        eyebrow={content.eyebrow}
        title={content.title}
        description={content.description}
      />

      <section className="grid gap-3 md:grid-cols-2 md:gap-4 xl:grid-cols-3">
        {sections.map(({ key, href, label, description, Icon }) => (
          <Card
            key={key}
            as="article"
            className="flex h-full flex-col gap-3 p-3 md:gap-4 md:p-4"
          >
            <span className="flex size-11 items-center justify-center border-2 border-(--edge) bg-accent text-primary">
              <Icon aria-hidden="true" className="size-5" />
            </span>

            <h2 className="text-xl font-semibold">{label}</h2>

            <p className="text-sm leading-7 text-muted-foreground">
              {description}
            </p>

            <Link
              href={href}
              className={getButtonClassName({
                color: "MAIN",
                variant: "link",
                size: "md",
                className: "mt-auto w-fit",
              })}
            >
              {content.openSection}
              <ArrowRight
                aria-hidden="true"
                className="size-4 rtl:rotate-180"
              />
            </Link>
          </Card>
        ))}
      </section>
    </main>
  );
}
