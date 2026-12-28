import ServicesPage from '@/src/views/ServicesPage';
import { pageMetadata } from '@/src/data/metadata';

export const metadata = pageMetadata({
  path: '/services',
  title: 'Therapy Services in Fort Thomas KY | Kelly Baker Curry',
  description:
    'Therapy services in Fort Thomas, KY and online: individual, couples, family, and coparenting therapy with Kelly Baker Curry, LCSW. See which fits you.',
  ogDescription:
    'Explore therapy services with Kelly Baker Curry, LCSW, for clients in Kentucky and Ohio.',
});

export default function Page() {
  return <ServicesPage />;
}
