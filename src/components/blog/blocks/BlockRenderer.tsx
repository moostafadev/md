import type { Block } from "@/shared/blog/blocks";

import type { ContentLabels } from "../labels";
import { CalloutBlock } from "./CalloutBlock";
import { CodeBlock } from "./CodeBlock";
import { CtaBlock } from "./CtaBlock";
import { DividerBlock } from "./DividerBlock";
import { FaqBlock } from "./FaqBlock";
import { GalleryBlock } from "./GalleryBlock";
import { HeadingBlock } from "./HeadingBlock";
import { ImageBlock } from "./ImageBlock";
import { ListBlock } from "./ListBlock";
import { ParagraphBlock } from "./ParagraphBlock";
import { QuoteBlock } from "./QuoteBlock";
import { TableBlock } from "./TableBlock";
import { VideoBlock } from "./VideoBlock";

type BlockRendererProps = {
  block: Block;
  headingId?: string;
  labels: ContentLabels;
};

export function BlockRenderer({
  block,
  headingId,
  labels,
}: BlockRendererProps) {
  switch (block.type) {
    case "heading":
      return <HeadingBlock block={block} id={headingId} />;
    case "paragraph":
      return <ParagraphBlock block={block} />;
    case "list":
      return <ListBlock block={block} />;
    case "quote":
      return <QuoteBlock block={block} />;
    case "callout":
      return <CalloutBlock block={block} />;
    case "code":
      return <CodeBlock block={block} labels={labels} />;
    case "image":
      return <ImageBlock block={block} />;
    case "gallery":
      return <GalleryBlock block={block} />;
    case "video":
      return <VideoBlock block={block} />;
    case "table":
      return <TableBlock block={block} />;
    case "divider":
      return <DividerBlock />;
    case "faq":
      return <FaqBlock block={block} />;
    case "cta":
      return <CtaBlock block={block} />;
  }
}
