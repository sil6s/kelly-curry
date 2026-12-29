import type { Metadata } from 'next';
import { BUSINESS_NAME } from './practice';

const OG_IMAGE = {
  url: '/og.png',
  width: 1200,
  height: 630,
  alt: `${BUSINESS_NAME}. Therapy in Fort Thomas, Kentucky.`,
};

/**
 * Next.js replaces (does not merge) a parent's `openGraph` and `alternates`, so
 * every page must set its own canonical and share image. Use this everywhere.
 */
export function pageMetadata({
  path,
  title,
  description,
  ogDescription = description,
  type = 'website',
}: {
  path: string;
  title: string;
  description: string;
  ogDescription?: string;
  type?: 'website' | 'article';
}): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title,
      description: ogDescription,
      url: path,
      siteName: BUSINESS_NAME,
      locale: 'en_US',
      type,
      images: [OG_IMAGE],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description: ogDescription,
      images: [OG_IMAGE.url],
    },
  };
}
