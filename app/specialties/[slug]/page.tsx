import ContentPageView from '@/src/components/ContentPageView';
import { specialties } from '@/src/data/content';
import { pageMetadata } from '@/src/data/metadata';

type Props = { params: { slug: string } };

export const dynamicParams = false;

const find = (slug: string) =>
  specialties.find((page) => page.path === `/specialties/${slug}`)!;

export function generateStaticParams() {
  return specialties.map((page) => ({ slug: page.path.split('/').pop()! }));
}

export function generateMetadata({ params }: Props) {
  const page = find(params.slug);
  return pageMetadata({
    path: page.path,
    title: page.seoTitle,
    description: page.metaDescription,
  });
}

export default function Page({ params }: Props) {
  return <ContentPageView page={find(params.slug)} />;
}
