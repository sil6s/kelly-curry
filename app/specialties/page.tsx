import HubPage from '@/src/components/HubPage';
import { linkCard, specialties } from '@/src/data/content';
import { pageMetadata } from '@/src/data/metadata';

export const metadata = pageMetadata({
  path: '/specialties',
  title: 'Therapy Specialties in Fort Thomas KY | Kelly Baker Curry',
  description:
    'Specialties include anxiety, depression, grief, trauma, burnout, life transitions, and premarital counseling in Fort Thomas, KY and online in KY and OH.',
});

export default function Page() {
  return (
    <HubPage
      path="/specialties"
      name="Specialties"
      h1="Therapy specialties: what Kelly can help with"
      lead="These are the concerns people most often bring to Kelly. You do not need to match a page exactly. If you are not sure where you fit, reach out and describe it in your own words."
      groups={[
        {
          heading: 'Therapy for what you are facing',
          intro:
            'Learn what each concern can look like and how therapy may help.',
          cards: specialties.map((page) => linkCard(page.path)),
        },
        {
          heading: 'Ways to meet',
          intro: 'Choose who will be in the room.',
          cards: [
            '/services/individual-therapy',
            '/services/couples-therapy',
            '/services/family-therapy',
            '/services/coparenting-therapy',
          ].map(linkCard),
        },
      ]}
    />
  );
}
