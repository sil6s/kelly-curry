import type { MetadataRoute } from 'next';
import { contentPages } from '@/src/data/content';
import { SITE_URL } from '@/src/data/seo';
import { serviceDetails } from '@/src/data/serviceDetails';

// `lastModified` is only sent where it is a real content date. Stamping every
// URL with the build time teaches search engines to ignore the field.
export default function sitemap(): MetadataRoute.Sitemap {
  const corePaths = [
    '',
    '/about',
    '/approach',
    '/services',
    '/specialties',
    '/areas-served',
    '/resources',
    '/patient-resources',
    '/contact',
    '/book',
    '/fees-insurance',
    ...serviceDetails.map((service) => `/services/${service.slug}`),
  ];

  return [
    ...corePaths.map((path) => ({ url: `${SITE_URL}${path}` })),
    ...contentPages.map((page) => ({
      url: `${SITE_URL}${page.path}`,
      lastModified: page.updated,
    })),
  ];
}
