import { CalloutEditor } from "./editors/CalloutEditor";
import { CodeEditor } from "./editors/CodeEditor";
import { CtaEditor } from "./editors/CtaEditor";
import { DividerEditor } from "./editors/DividerEditor";
import { FaqEditor } from "./editors/FaqEditor";
import { GalleryEditor } from "./editors/GalleryEditor";
import { HeadingEditor } from "./editors/HeadingEditor";
import { ImageEditor } from "./editors/ImageEditor";
import { ListEditor } from "./editors/ListEditor";
import { ParagraphEditor } from "./editors/ParagraphEditor";
import { QuoteEditor } from "./editors/QuoteEditor";
import { TableEditor } from "./editors/TableEditor";
import { VideoEditor } from "./editors/VideoEditor";
import type { BlockBodyProps } from "./types";

export function BlockBody({
  block,
  onChange,
  dir,
  labels,
  focus,
  paragraphKeys,
}: BlockBodyProps) {
  switch (block.type) {
    case "heading":
      return (
        <HeadingEditor
          block={block}
          onChange={onChange}
          dir={dir}
          labels={labels}
        />
      );
    case "paragraph":
      return (
        <ParagraphEditor
          block={block}
          onChange={onChange}
          dir={dir}
          labels={labels}
          focus={focus}
          keys={paragraphKeys}
        />
      );
    case "list":
      return (
        <ListEditor
          block={block}
          onChange={onChange}
          dir={dir}
          labels={labels}
        />
      );
    case "quote":
      return (
        <QuoteEditor
          block={block}
          onChange={onChange}
          dir={dir}
          labels={labels}
        />
      );
    case "callout":
      return (
        <CalloutEditor
          block={block}
          onChange={onChange}
          dir={dir}
          labels={labels}
        />
      );
    case "code":
      return (
        <CodeEditor
          block={block}
          onChange={onChange}
          dir={dir}
          labels={labels}
        />
      );
    case "image":
      return (
        <ImageEditor
          block={block}
          onChange={onChange}
          dir={dir}
          labels={labels}
        />
      );
    case "gallery":
      return (
        <GalleryEditor
          block={block}
          onChange={onChange}
          dir={dir}
          labels={labels}
        />
      );
    case "video":
      return (
        <VideoEditor
          block={block}
          onChange={onChange}
          dir={dir}
          labels={labels}
        />
      );
    case "table":
      return (
        <TableEditor
          block={block}
          onChange={onChange}
          dir={dir}
          labels={labels}
        />
      );
    case "divider":
      return (
        <DividerEditor
          block={block}
          onChange={onChange}
          dir={dir}
          labels={labels}
        />
      );
    case "faq":
      return (
        <FaqEditor
          block={block}
          onChange={onChange}
          dir={dir}
          labels={labels}
        />
      );
    case "cta":
      return (
        <CtaEditor
          block={block}
          onChange={onChange}
          dir={dir}
          labels={labels}
        />
      );
  }
}
