import HubPage from '@/src/components/HubPage';
import { linkCard } from '@/src/data/content';
import { pageMetadata } from '@/src/data/metadata';

export const metadata = pageMetadata({
  path: '/areas-served',
  title: 'Areas Served: Northern Kentucky & Cincinnati Therapist',
  description:
    'Therapist in Fort Thomas serving Newport, Covington, Fort Mitchell, Florence, and Cincinnati, in person or online anywhere in Kentucky and Ohio.',
});

export default function Page() {
  return (
    <HubPage
      path="/areas-served"
      name="Areas Served"
      h1="Therapy in Northern Kentucky and Cincinnati"
      lead="Kelly’s one office is in Fort Thomas, close to both sides of the river. Find your area for drive times, ways to meet, and what it costs. If you are farther away, she also meets online with clients anywhere in Kentucky or Ohio."
      groups={[
        {
          heading: 'Northern Kentucky',
          intro: 'In person in Fort Thomas, online, or some of each.',
          cards: [
            '/areas-served/campbell-county-ky',
            '/areas-served/covington-fort-mitchell-ky',
            '/areas-served/florence-union-ky',
            '/areas-served/northern-kentucky',
          ].map(linkCard),
        },
        {
          heading: 'Cincinnati and Ohio',
          intro: 'Kelly is licensed in Ohio as well as Kentucky.',
          cards: [
            '/areas-served/cincinnati-east-side',
            '/areas-served/couples-therapy-cincinnati',
            '/areas-served/coparenting-therapy-cincinnati',
            '/areas-served/cincinnati-ohio',
          ].map(linkCard),
        },
        {
          heading: 'Before you book',
          intro: 'What it costs, and which plans are accepted.',
          cards: ['/fees-insurance', '/online-therapy', '/book'].map(linkCard),
        },
      ]}
    />
  );
}
