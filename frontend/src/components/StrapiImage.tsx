
import Image from "next/image";
import { getMediaUrl } from "@/lib/media";
import type { StrapiMedia } from "@/types/media";

interface StrapiImageProps {
  media: StrapiMedia | null | undefined;
  alt?: string;
  className?: string;
  sizes?: string;
}

export default function StrapiImage({
  media,
  alt,
  className,
  sizes,
}: StrapiImageProps) {
  if (!media || !media.width || !media.height) {
    return null;
  }

  const src = getMediaUrl(media.url);

  if (!src) {
    return null;
  }

  return (
    <Image
      src={src}
      alt={alt ?? media.alternativeText ?? ""}
      width={media.width}
      height={media.height}
      className={className}
      sizes={sizes}
    />
  );
}
