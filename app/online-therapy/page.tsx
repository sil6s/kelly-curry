import ContentPageView from '@/src/components/ContentPageView';
import { onlineTherapy } from '@/src/data/content';
import { pageMetadata } from '@/src/data/metadata';

export const metadata = pageMetadata({
  path: onlineTherapy.path,
  title: onlineTherapy.seoTitle,
  description: onlineTherapy.metaDescription,
});

export default function Page() {
  return <ContentPageView page={onlineTherapy} />;
}
