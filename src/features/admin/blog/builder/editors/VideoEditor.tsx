import { getYoutubeId } from "@/shared/blog/video";

import { TextField } from "../fields";
import type { BlockEditorProps } from "../types";

export function VideoEditor({
  block,
  onChange,
  dir,
  labels,
}: BlockEditorProps<"video">) {
  const copy = labels.video;
  const id = getYoutubeId(block.url);
  const invalid = block.url.trim().length > 0 && !id;

  return (
    <div className="flex flex-col gap-3">
      <TextField
        label={copy.url}
        value={block.url}
        dir="ltr"
        placeholder={copy.placeholder}
        onChange={(url) => onChange({ ...block, url })}
      />

      {invalid && (
        <span role="alert" className="text-xs font-medium text-danger">
          {copy.invalid}
        </span>
      )}

      {id && (
        <div className="aspect-video max-w-md overflow-hidden border-2 border-edge bg-secondary">
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${id}`}
            title={block.caption || "YouTube video"}
            loading="lazy"
            allowFullScreen
            className="size-full"
          />
        </div>
      )}

      <TextField
        label={copy.caption}
        value={block.caption}
        dir={dir}
        onChange={(caption) => onChange({ ...block, caption })}
      />
    </div>
  );
}
