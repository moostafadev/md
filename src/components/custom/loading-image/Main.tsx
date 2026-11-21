import Image from "next/image";

import type { LoadingImageProps } from "./types";

export default function LoadingImage({ alt, placeholder = "blur", blurDataURL, ...props }: LoadingImageProps) {
  return (
    <Image
      {...props}
      alt={alt}
      placeholder={placeholder}
      blurDataURL={placeholder === "blur" ? blurDataURL : undefined}
    />
  );
}
