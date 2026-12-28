import ContentPageView from '@/src/components/ContentPageView';
import { insurancePages } from '@/src/data/content';
import { pageMetadata } from '@/src/data/metadata';

type Props = { params: { slug: string } };

export const dynamicParams = false;

const find = (slug: string) =>
  insurancePages.find((page) => page.path === `/insurance/${slug}`)!;

export function generateStaticParams() {
  return insurancePages.map((page) => ({ slug: page.path.split('/').pop()! }));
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
