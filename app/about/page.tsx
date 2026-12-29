import JsonLd from '@/src/components/JsonLd';
import { breadcrumbSchema, SITE_URL } from '@/src/data/seo';
import AboutPage from '@/src/views/AboutPage';
import { pageMetadata } from '@/src/data/metadata';

export const metadata = pageMetadata({
  path: '/about',
  title: 'About Kelly Baker Curry, LCSW | Fort Thomas KY Therapist',
  description:
    'Meet Kelly Baker Curry, MSW, MEd, LCSW, a Fort Thomas, KY therapist for individuals, couples, families, and co-parents in Kentucky and Ohio.',
  ogDescription:
    'Meet Kelly Baker Curry, a licensed clinical social worker serving clients in Kentucky and Ohio.',
});

export default function Page() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: 'Home', url: SITE_URL },
          { name: 'About', url: `${SITE_URL}/about` },
        ])}
      />
      <AboutPage />
    </>
  );
}
