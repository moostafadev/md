import type { ReactNode } from "react";

export function PosterPreviewFrame({ children }: { children: ReactNode }) {
  return (
    <div className="relative w-full aspect-[1200/630] [container-type:inline-size] overflow-hidden bg-secondary">
      {children}
    </div>
  );
}
