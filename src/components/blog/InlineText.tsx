import { Fragment } from "react";
import type { ReactNode } from "react";

import { parseInline } from "@/shared/blog/inline";
import type { InlineNode } from "@/shared/blog/inline";
import { LocaleLink } from "@/shared/i18n/navigation";

const LINK_CLASS =
  "font-medium text-primary underline underline-offset-4 transition-colors hover:text-primary/80";

function renderNodes(nodes: InlineNode[]): ReactNode[] {
  return nodes.map((node, index) => {
    switch (node.type) {
      case "text":
        return <Fragment key={index}>{node.value}</Fragment>;
      case "break":
        return <br key={index} />;
      case "code":
        return (
          <code
            key={index}
            dir="ltr"
            className="bg-secondary px-1.5 py-0.5 font-mono text-[0.9em]"
          >
            {node.value}
          </code>
        );
      case "bold":
        return <strong key={index}>{renderNodes(node.children)}</strong>;
      case "italic":
        return <em key={index}>{renderNodes(node.children)}</em>;
      case "strike":
        return <s key={index}>{renderNodes(node.children)}</s>;
      case "mark":
        return (
          <mark key={index} className="bg-primary/20 px-1 text-foreground">
            {renderNodes(node.children)}
          </mark>
        );
      case "link": {
        const external = /^(https?:|mailto:|tel:)/i.test(node.href);

        if (node.href.startsWith("/") && !external) {
          return (
            <LocaleLink key={index} href={node.href} className={LINK_CLASS}>
              {renderNodes(node.children)}
            </LocaleLink>
          );
        }

        return (
          <a
            key={index}
            href={node.href}
            className={LINK_CLASS}
            {...(/^https?:/i.test(node.href)
              ? { target: "_blank", rel: "noopener noreferrer" }
              : {})}
          >
            {renderNodes(node.children)}
          </a>
        );
      }
    }
  });
}

export function InlineText({ text }: { text: string }) {
  return <>{renderNodes(parseInline(text))}</>;
}
