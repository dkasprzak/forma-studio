import Image from 'next/image';
import type { Photo } from '@/types/project';

interface PhotographProps {
  photo: Photo;
  sizes: string;
  /** Tailwind aspect-ratio classes. Defaults to the proportions of the file. */
  ratio?: string;
  className?: string;
  priority?: boolean;
  /** Set to an empty string when the image is decorative or already described. */
  alt?: string;
}

export function Photograph({
  photo,
  sizes,
  ratio,
  className = '',
  priority = false,
  alt = photo.alt,
}: PhotographProps) {
  return (
    <span
      className={`block overflow-hidden bg-wapien ${ratio ?? ''}`}
      style={
        ratio ? undefined : { aspectRatio: `${photo.width} / ${photo.height}` }
      }
    >
      <Image
        src={photo.src}
        width={photo.width}
        height={photo.height}
        alt={alt}
        sizes={sizes}
        preload={priority}
        fetchPriority={priority ? 'high' : undefined}
        loading={priority ? undefined : 'lazy'}
        style={{ objectPosition: photo.focus }}
        className={`h-full w-full object-cover ${className}`}
      />
    </span>
  );
}
