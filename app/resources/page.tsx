import HubPage from '@/src/components/HubPage';
import { articles, linkCard } from '@/src/data/content';
import { pageMetadata } from '@/src/data/metadata';

export const metadata = pageMetadata({
  path: '/resources',
  title: 'Therapy Guides & Resources | Kelly Baker Curry, LCSW',
  description:
    'Plain-language guides on choosing a therapist, first sessions, therapy costs, couples work, coparenting, and grief from a Fort Thomas, KY practice.',
});

export default function Page() {
  return (
    <HubPage
      path="/resources"
      name="Therapy Guides"
      h1="Plain-language therapy guides"
      lead="Straight answers to questions people often have before starting therapy, and practical help for hard moments."
      groups={[
        {
          heading: 'Guides',
          intro: 'Short reads you can use whether or not you work with Kelly.',
          cards: articles.map((page) => linkCard(page.path)),
        },
        {
          heading: 'For clients',
          intro: 'Forms, fees, and the details you need before a first visit.',
          cards: [
            '/patient-resources',
            '/fees-insurance',
            '/online-therapy',
            '/contact',
          ].map(linkCard),
        },
      ]}
    />
  );
}
