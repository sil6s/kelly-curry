import Home from '@/src/views/Home';
import { pageMetadata } from '@/src/data/metadata';

export const metadata = pageMetadata({
  path: '/',
  title: 'Therapist in Fort Thomas KY | Kelly Baker Curry, LCSW',
  description:
    'Individual, couples, and family therapy, plus coparenting therapy or divorce support, in Fort Thomas, KY and online. Kelly Baker Curry, LCSW.',
  ogDescription:
    'Individual therapy, family therapy, couples therapy, and coparenting therapy or divorce support in Fort Thomas, KY and online.',
});

export default function Page() {
  return <Home />;
}
