import type { Metadata } from 'next';
import { site } from '@/data/site';

interface PageMetadata {
  title: string;
  description: string;
  path: string;
  image?: { src: string; width: number; height: number; alt: string };
}

/** Title, description, canonical address and Open Graph data for one page. */
export function pageMetadata({
  title,
  description,
  path,
  image,
}: PageMetadata): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: 'website',
      locale: 'pl_PL',
      siteName: site.name,
      title,
      description,
      url: path,
      images: image
        ? [
            {
              url: image.src,
              width: image.width,
              height: image.height,
              alt: image.alt,
            },
          ]
        : [
            {
              url: '/og.jpg',
              width: 1200,
              height: 630,
              alt: 'Dom na zboczu, FORMA Studio',
            },
          ],
    },
    twitter: { card: 'summary_large_image' },
  };
}
