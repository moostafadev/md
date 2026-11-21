import { Breadcrumb } from "@/components/custom/breadcrumb";
import type { BreadcrumbItem } from "@/components/custom/breadcrumb";

type PageHeadingProps = {
  eyebrow: string;
  title: string;
  description: string;
  breadcrumbs?: BreadcrumbItem[];
};

export function PageHeading({
  eyebrow,
  title,
  description,
  breadcrumbs,
}: PageHeadingProps) {
  return (
    <header className="flex max-w-3xl flex-col gap-5">
      {breadcrumbs && <Breadcrumb items={breadcrumbs} />}
      <div className="flex flex-col gap-4">
        <p className="text-sm font-semibold text-primary">{eyebrow}</p>
        <h1 className="text-4xl font-bold leading-tight md:text-5xl">{title}</h1>
        <p className="text-base leading-8 text-muted-foreground md:text-lg">
          {description}
        </p>
      </div>
    </header>
  );
}
