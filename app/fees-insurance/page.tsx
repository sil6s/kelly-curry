import FeesPage from '@/src/views/FeesPage';
import { pageMetadata } from '@/src/data/metadata';

export const metadata = pageMetadata({
  path: '/fees-insurance',
  title: 'Therapy Fees & Insurance in Fort Thomas KY | Kelly Baker Curry',
  description:
    'Session fees, accepted insurance, and payment details for individual, couples, family, and co-parenting therapy with Kelly Baker Curry, LCSW.',
});

export default function Page() {
  return <FeesPage />;
}
