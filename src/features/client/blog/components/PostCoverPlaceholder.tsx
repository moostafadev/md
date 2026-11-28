import { Newspaper } from "lucide-react";

export function PostCoverPlaceholder() {
  return (
    <div
      aria-hidden="true"
      className="flex aspect-video items-center justify-center border-b-2 border-edge bg-accent text-primary"
    >
      <Newspaper className="size-10 opacity-60" />
    </div>
  );
}
