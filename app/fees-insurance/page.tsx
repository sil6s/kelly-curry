import FeesPage from '@/src/views/FeesPage';
import { pageMetadata } from '@/src/data/metadata';

export const metadata = pageMetadata({
  path: '/fees-insurance',
  title: 'Therapy Fees & Accepted Insurance in Fort Thomas KY',
  description:
    'Individual therapy: insurance or self-pay. Family, couples, and coparenting therapy or divorce support: self-pay. See fees and accepted plans.',
});

export default function Page() {
  return <FeesPage />;
}
