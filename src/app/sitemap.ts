import type { MetadataRoute } from 'next';
import { projects } from '@/data/projects';
import { navigation, site } from '@/data/site';

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    '/',
    ...navigation.map(({ href }) => href),
    ...projects.map(({ slug }) => `/projekty/${slug}`),
    '/konsultacja',
    '/polityka-prywatnosci',
  ];
  return paths.map((path) => ({ url: new URL(path, site.url).href }));
}
