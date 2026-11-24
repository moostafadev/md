import { Badge } from "@/components/custom/badge";
import { Card } from "@/components/custom/card";
import { PageHeading } from "@/features/client/PageHeading";

import { ADMIN_CONTENT } from "../content";
import { getAdminNavItem } from "../shell/lib";
import type { AdminPlaceholderProps } from "./types";

export function AdminPlaceholderPage({ section }: AdminPlaceholderProps) {
  const content = ADMIN_CONTENT.placeholder;
  const item = getAdminNavItem(section);

  return (
    <main className="flex flex-1 flex-col gap-3 md:gap-4">
      <PageHeading
        eyebrow={content.eyebrow}
        title={item.label}
        description={item.description}
      />

      <Card className="flex flex-col items-start gap-3 p-3 md:gap-4 md:p-4">
        <Badge tone="neutral" pulse={false} animate={false}>
          {content.badge}
        </Badge>

        <h2 className="text-2xl font-semibold">{content.title}</h2>

        <p className="max-w-2xl leading-8 text-muted-foreground">
          {content.description}
        </p>
      </Card>
    </main>
  );
}
