import type { PanelHeadingProps } from "./types";

export default function PanelHeading({
  title,
  description,
}: PanelHeadingProps) {
  return (
    <header className="flex flex-col gap-1">
      <h2 className="text-2xl font-bold leading-tight">{title}</h2>
      <p className="leading-8 text-muted-foreground">{description}</p>
    </header>
  );
}
