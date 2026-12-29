import JsonLd from '@/src/components/JsonLd';
import { breadcrumbSchema, SITE_URL } from '@/src/data/seo';
import PatientResourcesPage from '@/src/views/PatientResourcesPage';
import { pageMetadata } from '@/src/data/metadata';

export const metadata = pageMetadata({
  path: '/patient-resources',
  title: 'Therapy Patient Resources | Kelly Baker Curry, LCSW',
  description:
    'Find therapy intake forms, appointment information, session details, and helpful resources for beginning care with Kelly Baker Curry, LCSW.',
  ogDescription:
    'Helpful forms, fees, and appointment information for clients beginning therapy with Kelly Baker Curry, LCSW.',
});

export default function Page() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: 'Home', url: SITE_URL },
          { name: 'Patient Resources', url: `${SITE_URL}/patient-resources` },
        ])}
      />
      <PatientResourcesPage />
    </>
  );
}
