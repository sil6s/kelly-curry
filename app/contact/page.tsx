import ContactPage from '@/src/views/Contact';
import { pageMetadata } from '@/src/data/metadata';

export const metadata = pageMetadata({
  path: '/contact',
  title: 'Contact Kelly Baker Curry, LCSW | Fort Thomas KY Therapist',
  description:
    'Contact Kelly Baker Curry, MSW, MEd, LCSW, to schedule a therapy consultation in Fort Thomas, KY, with services for Kentucky and Ohio clients.',
  ogDescription:
    'Reach Kelly Baker Curry, LCSW, for general office questions or appointment requests in Fort Thomas, Kentucky.',
});

export default function Page() {
  return <ContactPage />;
}
