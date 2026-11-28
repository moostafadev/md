import { Card } from "@/components/custom/card";
import { PanelHeading } from "@/components/custom/panel-heading";
import { getAdminFaqs } from "@/server/faqs/queries";

import { AddFaqButton } from "./components/AddFaqButton";
import { FaqsList } from "./components/FaqsList";
import { FaqsStats } from "./components/FaqsStats";
import { FAQS_CONTENT } from "./content";

export async function FaqsPanel() {
  const content = FAQS_CONTENT.panel;
  const faqs = await getAdminFaqs();

  return (
    <section className="flex flex-col gap-3 md:gap-4">
      <PanelHeading title={content.title} description={content.description} />

      <FaqsStats faqs={faqs} />

      <div className="flex pb-1.5 pe-1.5">
        <AddFaqButton />
      </div>

      {faqs.length > 0 ? (
        <FaqsList faqs={faqs} />
      ) : (
        <Card className="flex flex-col items-start gap-3 p-3 md:p-4">
          <h3 className="text-xl font-semibold">{content.emptyTitle}</h3>
          <p className="max-w-2xl leading-8 text-muted-foreground">
            {content.emptyDescription}
          </p>
        </Card>
      )}
    </section>
  );
}
