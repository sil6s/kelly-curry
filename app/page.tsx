import Home from '@/src/views/Home';
import { pageMetadata } from '@/src/data/metadata';

export const metadata = pageMetadata({
  path: '/',
  title: 'Therapist in Fort Thomas KY | Kelly Baker Curry, LCSW',
  description:
    'Kelly Baker Curry, MSW, MEd, LCSW, offers individual, couples, family, and coparenting therapy in Fort Thomas, KY, serving clients in Kentucky and Ohio.',
  ogDescription:
    'Therapy in Fort Thomas, KY, for individuals, couples, families, and co-parents, with services available for clients in Kentucky and Ohio.',
});

export default function Page() {
  return <Home />;
}
