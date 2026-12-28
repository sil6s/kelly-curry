import ServicesPage from '@/src/views/ServicesPage';
import { pageMetadata } from '@/src/data/metadata';

export const metadata = pageMetadata({
  path: '/services',
  title: 'Individual, Couples & Family Therapy in Fort Thomas KY',
  description:
    'Explore individual therapy, couples therapy, family therapy, and coparenting therapy with Kelly Baker Curry, LCSW, serving clients in Kentucky and Ohio.',
  ogDescription:
    'Explore therapy services with Kelly Baker Curry, LCSW, for clients in Kentucky and Ohio.',
});

export default function Page() {
  return <ServicesPage />;
}
