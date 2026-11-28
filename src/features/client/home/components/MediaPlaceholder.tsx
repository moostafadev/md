import type { MediaPlaceholderProps } from "../types";

export function MediaPlaceholder({
  Icon,
  faded = false,
}: MediaPlaceholderProps) {
  return (
    <div
      aria-hidden="true"
      className="absolute inset-0 flex items-center justify-center bg-accent text-primary"
    >
      <Icon className={`size-10 ${faded ? "opacity-20" : "opacity-60"}`} />
    </div>
  );
}
