import AboutPage from '@/src/views/AboutPage';
import { pageMetadata } from '@/src/data/metadata';

export const metadata = pageMetadata({
  path: '/about',
  title: 'About Kelly Baker Curry, MSW, MEd, LCSW | Fort Thomas Therapist',
  description:
    'Meet Kelly Baker Curry, MSW, MEd, LCSW, a Fort Thomas, KY therapist for individuals, couples, families, and co-parents in Kentucky and Ohio.',
  ogDescription:
    'Meet Kelly Baker Curry, a licensed clinical social worker serving clients in Kentucky and Ohio.',
});

export default function Page() {
  return <AboutPage />;
}
