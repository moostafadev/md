import { SHARE_TARGETS } from "./constants";
import { getShareHref } from "./lib";
import { ShareIcon } from "./ShareIcon";
import type { ShareLinksProps } from "./types";

export function ShareLinks({
  url,
  title,
  shareOn,
  onNavigate,
}: ShareLinksProps) {
  return (
    <>
      {SHARE_TARGETS.map((target) => {
        const name = `${shareOn} ${target.name}`;

        return (
          <a
            key={target.key}
            href={getShareHref(target.key, url, title)}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={name}
            title={name}
            onClick={onNavigate}
            className={`flex size-9 shrink-0 items-center justify-center text-foreground transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary md:size-10 ${target.className}`}
          >
            <ShareIcon target={target.key} />
          </a>
        );
      })}
    </>
  );
}
