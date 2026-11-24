"use client";

import Image from "next/image";
import { useState } from "react";

import type { ProjectGalleryProps } from "../types";

export function ProjectGallery({
  images,
  title,
  altTemplate,
}: ProjectGalleryProps) {
  const [index, setIndex] = useState(0);
  const active = images[index] ?? images[0];

  const getAlt = (position: number) =>
    altTemplate
      .replace("{title}", title)
      .replace("{index}", String(position + 1));

  return (
    <div className="flex flex-col gap-3">
      <div className="relative aspect-[16/10] w-full overflow-hidden border-2 border-(--edge) bg-secondary">
        <Image
          src={active}
          alt={getAlt(index)}
          fill
          sizes="(min-width: 640px) 36rem, 100vw"
          className="object-cover"
        />
      </div>

      <ul className="grid grid-cols-3 gap-2">
        {images.map((src, position) => (
          <li key={src}>
            <button
              type="button"
              onClick={() => setIndex(position)}
              aria-pressed={position === index}
              aria-label={getAlt(position)}
              className={`relative aspect-[16/10] w-full cursor-pointer overflow-hidden border-2 transition-opacity ${
                position === index
                  ? "border-primary"
                  : "border-(--edge) opacity-70 hover:opacity-100"
              }`}
            >
              <Image
                src={src}
                alt=""
                fill
                sizes="12rem"
                className="object-cover"
              />
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
