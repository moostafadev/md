import {
  CircleHelp,
  Code,
  Heading2,
  Image as ImageIcon,
  Images,
  Info,
  List,
  Minus,
  MousePointerClick,
  Pilcrow,
  Quote,
  Table as TableIcon,
  Video,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

import type { BlockType } from "@/shared/blog/blocks";

export const BLOCK_ICONS: Record<BlockType, LucideIcon> = {
  heading: Heading2,
  paragraph: Pilcrow,
  list: List,
  quote: Quote,
  callout: Info,
  code: Code,
  image: ImageIcon,
  gallery: Images,
  video: Video,
  table: TableIcon,
  divider: Minus,
  faq: CircleHelp,
  cta: MousePointerClick,
};
