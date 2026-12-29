import type { ContentPage } from './types';

const UPDATED = '2026-12-28';

/**
 * Keep this list short. Each area page needs something true and specific to say
 * about that area. Cloning one per town would be treated as doorway pages.
 */
export const areas: ContentPage[] = [
  {
    path: '/areas-served/northern-kentucky',
    kind: 'area',
    name: 'Northern Kentucky',
    h1: 'Therapist in Northern Kentucky',
    seoTitle: 'Northern Kentucky Therapist | Kelly Baker Curry, LCSW',
    metaDescription:
      'Therapist in Northern Kentucky: in-person sessions in Fort Thomas, online therapy across Kentucky, or a mix of both, with Kelly Baker Curry, LCSW.',
    summary:
      'In-person sessions in Fort Thomas for Campbell, Kenton, and Boone County clients.',
    lead: 'Kelly Baker Curry, LCSW sees Northern Kentucky clients in person at her Fort Thomas office and online anywhere in Kentucky. She works with adults, couples, families, and co-parents.',
    sections: [
      {
        heading: 'A Northern Kentucky office in Campbell County',
        paragraphs: [
          'The office is at 337 Tower Hill Road in Fort Thomas, at Watch Point. It is a [home office](/about), in a house at the top of a long driveway, so it feels quieter than a typical clinic.',
          'It is convenient to nearby Campbell County communities such as Newport, Bellevue, Dayton, Southgate, Highland Heights, Cold Spring, and Alexandria, and within reach of Covington, Fort Mitchell, Erlanger, and Florence.',
        ],
      },
      {
        heading: 'Rooted in the area',
        paragraphs: [
          'Kelly earned her bachelor’s degree, Master of Education, and Master of Social Work at Northern Kentucky University. Before opening her practice, she worked in Mental Health Court.',
          'Her practice is intentionally small. You meet with Kelly every time.',
        ],
      },
      {
        heading: 'Find your area',
        paragraphs: [
          'Drive times, ways to meet, and what brings people in, for each side of Northern Kentucky:',
        ],
        bullets: [
          '[Newport, Bellevue, and Campbell County](/areas-served/campbell-county-ky)',
          '[Covington, Fort Mitchell, and Kenton County](/areas-served/covington-fort-mitchell-ky)',
          '[Florence, Union, and Boone County](/areas-served/florence-union-ky)',
        ],
      },
      {
        heading: 'Local guides',
        paragraphs: [
          'These guides are written for people who live here, whether or not you become a client:',
        ],
        bullets: [
          '[Marriage counseling in Northern Kentucky](/resources/marriage-counseling-northern-kentucky): cost, licenses, and what to ask',
          '[Coparenting in Northern Kentucky](/resources/coparenting-in-northern-kentucky) after divorce or separation',
          '[Grief support in Northern Kentucky](/resources/grief-support-northern-kentucky): groups, counseling, and help for children',
        ],
      },
      {
        heading: 'In person or online',
        paragraphs: [
          'In-person appointments are held Monday to Thursday, 9am to 6pm. Virtual sessions are held on Fridays. [Online sessions](/online-therapy) can make regular therapy more realistic if you live farther out or have a full schedule. You can also [combine the two](/resources/in-person-or-online-therapy).',
        ],
      },
    ],
    faq: [
      {
        question: 'Where in Northern Kentucky is the office?',
        answer:
          'The office is at 337 Tower Hill Road, Fort Thomas, KY 41075, in Campbell County. Directions are on the contact page.',
      },
      {
        question: 'Can I see Kelly if I live elsewhere in Kentucky?',
        answer:
          'Yes. Kelly is licensed in Kentucky, so virtual sessions may be available anywhere in the state, depending on fit and availability.',
      },
    ],
    related: [
      '/services/individual-therapy',
      '/services/couples-therapy',
      '/online-therapy',
      '/areas-served/cincinnati-ohio',
    ],
    sources: [],
    updated: UPDATED,
  },
  {
    path: '/areas-served/cincinnati-ohio',
    kind: 'area',
    name: 'Cincinnati & Ohio',
    h1: 'Therapy for Cincinnati and Ohio clients',
    seoTitle: 'Therapist for Cincinnati & Ohio Clients | Kelly Baker Curry',
    metaDescription:
      'Licensed in Ohio and Kentucky, Kelly Baker Curry offers online therapy for Ohio residents and in-person sessions in Fort Thomas, near Cincinnati.',
    summary:
      'Ohio-licensed online sessions, or in-person sessions across the river in Fort Thomas.',
    lead: 'Kelly Baker Curry is licensed in Ohio as well as Kentucky. Ohio clients can meet online from home, come to the Fort Thomas office across the river from Cincinnati, or do some of each.',
    sections: [
      {
        heading: 'Why the Ohio license matters',
        paragraphs: [
          'For [online therapy](/online-therapy), what counts is where you are during the session, not where the therapist’s office is. Because Kelly holds a license in each state, you can meet from home in Ohio one week and in Fort Thomas the next.',
          'In Ohio, her license is Licensed Independent Social Worker (LISW), number I.2304547. In Kentucky, it is Licensed Clinical Social Worker (LCSW), number 254297. The titles differ by state.',
        ],
      },
      {
        heading: 'If you prefer to meet in person',
        paragraphs: [
          'There is one office, [in Fort Thomas, Kentucky](/areas-served/northern-kentucky). There is no Cincinnati office. Fort Thomas is just across the Ohio River and close to I-471, and some people like having therapy a little apart from work and home.',
        ],
      },
      {
        heading: 'Popular with Cincinnati clients',
        paragraphs: ['These pages go into more detail for Ohio clients:'],
        bullets: [
          '[Couples therapy for Cincinnati couples](/areas-served/couples-therapy-cincinnati), in person or online',
          '[Coparenting therapy](/areas-served/coparenting-therapy-cincinnati) when parents live in different states',
          '[Hyde Park, Mt. Lookout, and Anderson](/areas-served/cincinnati-east-side), about 20 minutes away',
        ],
      },
      {
        heading: 'Insurance for Ohio residents',
        paragraphs: [
          'Insurance may be available for individual therapy. Plans can treat out-of-state offices and telehealth differently, so [ask your insurer](/resources/therapy-cost-and-insurance) about both before your first appointment. Couples, family, coparenting, and divorce support sessions are [self-pay](/fees-insurance#couples-family-insurance).',
        ],
      },
    ],
    faq: [
      {
        question: 'Does Kelly have an office in Cincinnati?',
        answer:
          'No. The only office is in Fort Thomas, Kentucky. Ohio clients can come there or meet online.',
      },
      {
        question:
          'Can I do online therapy from Columbus, Dayton, or Cleveland?',
        answer:
          'Virtual sessions may be available anywhere in Ohio, as long as you are physically in Ohio or Kentucky during the session.',
      },
      {
        question: 'Can partners join from different places?',
        answer:
          'Ask when you request an appointment. Each person would need to be in Kentucky or Ohio during the session, and Kelly will talk through whether that setup suits the work.',
      },
    ],
    related: [
      '/online-therapy',
      '/services/couples-therapy',
      '/fees-insurance',
      '/areas-served/northern-kentucky',
    ],
    sources: [],
    updated: UPDATED,
  },
];

export const onlineTherapy: ContentPage = {
  path: '/online-therapy',
  kind: 'online',
  name: 'Online Therapy',
  h1: 'Online therapy in Kentucky and Ohio',
  seoTitle: 'Online Therapy in Kentucky & Ohio | Kelly Baker Curry, LCSW',
  metaDescription:
    'Online therapy for adults, couples, and co-parents in Kentucky and Ohio with a licensed LCSW. How virtual sessions work, privacy, and fees.',
  summary: 'Meet by video from home, anywhere in Kentucky or Ohio.',
  lead: 'Kelly offers online therapy to clients who are in Kentucky or Ohio at the time of the session. It is the same kind of conversation you would have in the office, by video. You can meet online every time, or mix online and in-person sessions.',
  checklist: {
    title: 'Online sessions may suit you if',
    items: [
      'You live too far from Fort Thomas for a weekly drive',
      'Childcare, work, or health makes travel hard',
      'You feel more at ease talking from home',
      'You travel within Kentucky and Ohio',
      'You want to keep going when weather or illness gets in the way',
      'You have a private place to talk for 50 minutes',
    ],
  },
  sections: [
    {
      heading: 'What you need for online therapy',
      paragraphs: ['Setup is simple. Before your first session, plan for:'],
      bullets: [
        'A phone, tablet, or computer with a camera and microphone',
        'A steady internet connection',
        'A private spot where you will not be overheard',
        'Headphones, if other people are nearby',
        'A signed telehealth consent form, available on the [patient resources page](/patient-resources)',
      ],
    },
    {
      heading: 'Where you are matters',
      paragraphs: [
        'Therapists are licensed state by state. Kelly is licensed in [Kentucky](/areas-served/northern-kentucky) and [Ohio](/areas-served/cincinnati-ohio), so you need to be in one of those states during the session, even if you live there and are only traveling elsewhere for the week.',
      ],
    },
    {
      heading: 'Mix online therapy with office visits',
      paragraphs: [
        'You do not have to choose one for good. Some people come to the [Fort Thomas home office](/areas-served/northern-kentucky) Monday to Thursday when they can and meet online on a Friday when they cannot. This guide compares [in-person and online therapy](/resources/in-person-or-online-therapy).',
      ],
    },
    {
      heading: 'When meeting in person is better',
      paragraphs: [
        'Online therapy is not right for every situation. If you do not have privacy at home, are in crisis, or are working through intense conflict as a couple or family, Kelly may suggest meeting in person or refer you to a higher level of support.',
      ],
    },
  ],
  faq: [
    {
      question: 'Is online therapy as effective as in person?',
      answer:
        'Research has found video therapy comparable to in-person care for many common concerns. Personal fit, privacy, and the kind of support you need still matter.',
    },
    {
      question: 'When are virtual sessions held?',
      answer:
        'Virtual sessions are held on Fridays. In-person appointments run Monday to Thursday, 9am to 6pm.',
    },
    {
      question: 'Does insurance cover online therapy?',
      answer:
        'Insurance may be available for individual therapy, and coverage for telehealth depends on your plan. Couples, family, coparenting, and divorce support sessions are self-pay.',
    },
  ],
  related: [
    '/services/individual-therapy',
    '/areas-served/cincinnati-ohio',
    '/areas-served/northern-kentucky',
    '/patient-resources',
  ],
  sources: [
    {
      label:
        'U.S. Department of Health and Human Services: Telehealth for patients',
      href: 'https://telehealth.hhs.gov/patients',
    },
  ],
  updated: UPDATED,
};
