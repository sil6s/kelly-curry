import HubPage from '@/src/components/HubPage';
import { articles, linkCard } from '@/src/data/content';
import { pageMetadata } from '@/src/data/metadata';

export const metadata = pageMetadata({
  path: '/resources',
  title: 'Therapy Blog & Guides | Kelly Baker Curry, LCSW',
  description:
    'Therapy blog with plain-language guides on anxiety, couples work, grief, coparenting, costs, and insurance, from a private practice in Fort Thomas, KY.',
});

const TOPICS = [
  {
    heading: 'Northern Kentucky guides',
    intro: 'Local help, local numbers, and how things work around here.',
    slugs: [
      'marriage-counseling-northern-kentucky',
      'coparenting-in-northern-kentucky',
      'grief-support-northern-kentucky',
      'mental-health-resources-northern-kentucky',
    ],
  },
  {
    heading: 'Starting therapy',
    intro: 'What to expect, how to choose, and how to make it fit your week.',
    slugs: [
      'in-person-or-online-therapy',
      'how-often-should-you-go-to-therapy',
      'first-therapy-session',
      'how-to-choose-a-therapist',
      'lcsw-psychologist-or-psychiatrist',
      'individual-or-couples-therapy',
    ],
  },
  {
    heading: 'Anxiety, grief, and hard seasons',
    intro: 'Gentle, practical help for you or someone you love.',
    slugs: [
      'panic-attack-or-anxiety',
      'grief-during-the-holidays',
      'supporting-someone-who-is-grieving',
    ],
  },
  {
    heading: 'Couples, families, and coparenting',
    intro: 'Ways to start conversations that are easy to put off.',
    slugs: [
      'ask-your-partner-to-try-couples-therapy',
      'parallel-parenting-vs-coparenting',
      'coparenting-communication-tips',
      'talking-to-children-about-separation',
    ],
  },
  {
    heading: 'Cost and insurance',
    intro: 'What therapy costs, what plans may pay, and what to ask.',
    slugs: [
      'therapy-cost-and-insurance',
      'what-is-a-superbill',
      'does-insurance-cover-couples-therapy',
    ],
  },
];

// A guide left out of every topic would be invisible, so fail the build.
for (const { path } of articles) {
  if (!TOPICS.some((t) => t.slugs.some((s) => path === `/resources/${s}`))) {
    throw new Error(`${path} is missing from the blog page topics`);
  }
}

export default function Page() {
  return (
    <HubPage
      path="/resources"
      name="Therapy Blog"
      h1="Therapy blog and guides"
      lead="Straight answers to questions people often have before starting therapy, and practical help for hard moments."
      groups={[
        ...TOPICS.map(({ slugs, ...group }) => ({
          ...group,
          cards: slugs.map((slug) => linkCard(`/resources/${slug}`)),
        })),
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
