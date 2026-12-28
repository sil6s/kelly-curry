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
  return <PatientResourcesPage />;
}
