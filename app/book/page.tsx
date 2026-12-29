import BookPage from '@/src/views/BookPage';
import { pageMetadata } from '@/src/data/metadata';

export const metadata = pageMetadata({
  path: '/book',
  title: 'Book a Therapy Appointment | Kelly Baker Curry, LCSW',
  description:
    'How to book therapy with Kelly Baker Curry, LCSW in Fort Thomas, KY or online. Six short steps, what to have ready, and a link to request your time.',
});

export default function Page() {
  return <BookPage />;
}
