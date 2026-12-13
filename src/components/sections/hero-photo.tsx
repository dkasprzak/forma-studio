import { getImageProps } from 'next/image';
import type { Photo } from '@/types/project';

/**
 * Two crops of one photograph. Phones get an upright frame with more sky,
 * so the headline never runs into the trees.
 */
export function HeroPhoto({ photo }: { photo: Photo }) {
  const { props: wide } = getImageProps({
    src: photo.src,
    width: photo.width,
    height: photo.height,
    alt: photo.alt,
    sizes: '110vw',
    loading: 'eager',
    fetchPriority: 'high',
  });
  const {
    props: { srcSet: uprightSrcSet },
  } = getImageProps({
    src: photo.src.replace('.webp', '-pion.webp'),
    width: 930,
    height: 1990,
    alt: '',
    sizes: '100vw',
    quality: 60,
  });

  return (
    <picture>
      <source media="(max-width: 767px)" srcSet={uprightSrcSet} sizes="100vw" />
      {/* eslint-disable-next-line jsx-a11y/alt-text -- alt comes from getImageProps */}
      <img
        {...wide}
        className="h-full w-full object-cover object-[50%_50%] md:origin-top-left md:scale-[1.1] md:object-[78%_50%]"
      />
    </picture>
  );
}
