import { Accordion, AccordionItem } from "@/components/custom/accordion";
import type { BlockOf } from "@/shared/blog/blocks";

import { InlineText } from "../InlineText";

export function FaqBlock({ block }: { block: BlockOf<"faq"> }) {
  return (
    <Accordion allowMultiple>
      {block.items.map((item, index) => (
        <AccordionItem
          key={index}
          value={`faq-${index}`}
          trigger={
            <span className="font-semibold">
              <InlineText text={item.question} />
            </span>
          }
        >
          <p className="px-4 py-3 text-sm leading-7 text-muted-foreground">
            <InlineText text={item.answer} />
          </p>
        </AccordionItem>
      ))}
    </Accordion>
  );
}
