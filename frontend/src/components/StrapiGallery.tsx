
import StrapiImage from "@/components/StrapiImage";
import type { StrapiMedia } from "@/types/media";

interface StrapiGalleryProps {
  media: StrapiMedia[] | null | undefined;
}

export default function StrapiGallery({
  media,
}: StrapiGalleryProps) {
  if (!media || media.length === 0) {
    return null;
  }

  return (
    <div>
      {media.map((image) => (
        <StrapiImage
          key={image.id}
          media={image}
        />
      ))}
    </div>
  );
}
