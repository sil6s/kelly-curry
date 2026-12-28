import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import ServiceDetailPage from '@/src/components/ServiceDetailPage';
import { linkCard } from '@/src/data/content';
import { pageMetadata } from '@/src/data/metadata';
import {
  getServiceDetail,
  serviceDetails,
  type ServiceSlug,
} from '@/src/data/serviceDetails';

// Resolved on the server so guide text stays out of the client bundle.
const READ_NEXT: Record<ServiceSlug, string[]> = {
  'individual-therapy': [
    '/specialties/anxiety-therapy',
    '/specialties/depression-therapy',
    '/specialties/grief-counseling',
    '/specialties/trauma-therapy',
    '/specialties/life-transitions',
    '/resources/how-often-should-you-go-to-therapy',
  ],
  'couples-therapy': [
    '/specialties/premarital-counseling',
    '/approach/emotionally-focused-therapy',
    '/resources/individual-or-couples-therapy',
    '/specialties/rebuilding-trust',
    '/resources/ask-your-partner-to-try-couples-therapy',
    '/resources/does-insurance-cover-couples-therapy',
  ],
  'family-therapy': [
    '/specialties/grief-counseling',
    '/specialties/life-transitions',
    '/resources/coparenting-communication-tips',
    '/specialties/blended-families',
    '/fees-insurance',
  ],
  'coparenting-therapy': [
    '/resources/coparenting-communication-tips',
    '/specialties/life-transitions',
    '/resources/talking-to-children-about-separation',
    '/specialties/blended-families',
    '/fees-insurance',
  ],
};

export const dynamicParams = false;

export function generateStaticParams() {
  return serviceDetails.map((service) => ({ service: service.slug }));
}

export function generateMetadata({
  params,
}: {
  params: { service: string };
}): Metadata {
  const service = getServiceDetail(params.service);
  if (!service) notFound();

  return pageMetadata({
    path: `/services/${service.slug}`,
    title: service.seoTitle,
    description: service.metaDescription,
    ogDescription: service.ogDescription,
  });
}

export default function Page({ params }: { params: { service: string } }) {
  return (
    <ServiceDetailPage
      slug={params.service}
      readNext={(READ_NEXT[params.service as ServiceSlug] ?? []).map(linkCard)}
    />
  );
}
