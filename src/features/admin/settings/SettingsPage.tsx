import { IdeasPanel } from "@/features/admin/blog/ideas/IdeasPanel";
import { FaqsPanel } from "@/features/admin/faqs";
import { getAdminNavItem } from "@/features/admin/shell";
import { PageHeading } from "@/features/client/PageHeading";

import { SettingsTabs } from "./components/SettingsTabs";
import { SETTINGS_CONTENT } from "./content";

export function SettingsPage() {
  const item = getAdminNavItem("settings");

  return (
    <main className="flex flex-1 flex-col gap-3 md:gap-4">
      <PageHeading
        eyebrow={SETTINGS_CONTENT.eyebrow}
        title={item.label}
        description={item.description}
      />

      <SettingsTabs ideas={<IdeasPanel />} faqs={<FaqsPanel />} />
    </main>
  );
}
