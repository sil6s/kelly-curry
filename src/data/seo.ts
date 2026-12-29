import type { ContentPage } from './content/types';
import { EMAIL, PHONE, SITE_URL } from './practice';

export { SITE_URL };

export const homeFaq = [
  {
    question: 'How much does therapy cost?',
    answer:
      'A 50-minute session is $150 for individual therapy, $175 for couples therapy, $200 for family therapy, and $225 for coparenting therapy.',
  },
  {
    question: 'Do you take insurance?',
    answer:
      'Yes, for individual therapy. Kelly accepts Aetna, Cigna, Blue Cross Blue Shield, UnitedHealthcare, UMR, Medical Mutual, MedBen, Custom Design Benefits, and Lyra. Couples, family, and coparenting therapy are self-pay.',
  },
  {
    question: 'What happens in the first session?',
    answer:
      'You and Kelly get to know each other. You will talk about what brought you in, what you hope will change, and any questions you have. You do not need to prepare, and you choose how much to share.',
  },
  {
    question: 'Can I do therapy online?',
    answer:
      'Yes. Kelly is licensed in Kentucky and Ohio and offers video sessions on Fridays. You can also meet in person in Fort Thomas, or do a mix of both.',
  },
  {
    question: 'What if I do not know which type of therapy I need?',
    answer:
      'That is fine, and it is common. Call, text, or send a message, and Kelly will help you decide between individual, couples, family, and coparenting therapy.',
  },
];

export const servicesFaq = [
  {
    question: 'Which of these therapy services is right for me?',
    answer:
      'Start with who the problem involves. If it is mostly about how you feel, choose individual therapy. If it is between you and a partner, choose couples therapy. Family therapy is for the wider family, and coparenting therapy is for parents who live apart. If you are unsure, call, text, or send a message and the office can help.',
  },
  {
    question: 'How much do therapy services cost?',
    answer:
      'A 50-minute session is $150 for individual therapy, $175 for couples therapy, $200 for family therapy, and $225 for coparenting therapy.',
  },
  {
    question: 'Which therapy services does insurance cover?',
    answer:
      'Kelly accepts several insurance plans for individual therapy. Couples, family, and coparenting therapy are self-pay at this practice.',
  },
  {
    question: 'Are therapy services available online?',
    answer:
      'Yes. Kelly is licensed in Kentucky and Ohio and offers online sessions on Fridays for clients who are in either state. In-person sessions are Monday to Thursday in Fort Thomas.',
  },
  {
    question: 'What can therapy help with?',
    answer:
      'People come to therapy for anxiety, grief, trauma, depression, relationship stress, family conflict, and life changes, or because something feels off and they want to understand it.',
  },
];

export const feesFaq = [
  {
    question: 'How much does therapy with Kelly cost?',
    answer:
      'A 50-minute session is $150 for individual therapy, $175 for couples therapy, $200 for family therapy, and $225 for coparenting therapy.',
  },
  {
    question: 'Does Kelly take insurance?',
    answer:
      'Yes, for individual therapy. Kelly accepts Aetna, Cigna, Blue Cross Blue Shield, UnitedHealthcare, UMR, Medical Mutual, MedBen, Custom Design Benefits, and Lyra. Benefits and eligibility may need to be verified before an appointment is confirmed.',
  },
  {
    question: 'Is couples or family therapy covered by insurance?',
    answer:
      'No. Couples, family, and coparenting therapy are self-pay at this practice. Insurance generally covers treatment of a diagnosed condition in one person, while this work focuses on the relationship itself.',
  },
  {
    question: 'Can I use out-of-network benefits?',
    answer:
      'Kelly can provide a superbill for any service, including couples and family therapy, for you to submit to your insurer. Your plan decides whether it reimburses you and how much. Couples and family sessions are often not reimbursed, so check with your insurer first.',
  },
];

export const bookingFaq = [
  {
    question: 'Can I use insurance?',
    answer:
      'Yes, for individual therapy only. Couples, family, and coparenting sessions are self-pay. If you plan to use insurance, have photos of the front and back of your card ready.',
  },
  {
    question: 'What if I do not see my service or a time that works?',
    answer:
      'If no time suits you, choose “Join Waitlist” on the calendar page. If your service is not listed, call, text, or send a message and Kelly will help you book it.',
  },
  {
    question: 'Do I need a portal account to book?',
    answer:
      'No. Choose “I’m a New Client” and follow the steps. The sign-in link is for people who already see Kelly.',
  },
  {
    question: 'How much is a session?',
    answer:
      'A 50-minute session is $150 for individual therapy, $175 for couples therapy, $200 for family therapy, and $225 for coparenting therapy.',
  },
];

export const contactFaq = [
  {
    question: 'How do I schedule a consultation?',
    answer:
      'Choose “Request an Appointment” on any page. The booking page walks you through each step, then links to SimplePractice, the secure service Kelly uses for scheduling. If you do not see the service you need, call, text, or send a message.',
  },
  {
    question: 'Where is Kelly’s office located?',
    answer:
      'Kelly sees clients at her home office at Watch Point in Fort Thomas, Kentucky. It is a house at the top of a long driveway, and in-person sessions are by appointment.',
  },
  {
    question: 'How do existing clients sign in to the Client Portal?',
    answer:
      'Open the Client Portal from the menu, or go to kbc-therapy.com/portal, and choose “I’m an existing client.” New clients do not need the portal to begin. They can request an appointment instead.',
  },
  {
    question: 'Where do I park for my therapy session?',
    answer:
      'Follow the long driveway to Kelly’s house at the very top and park in the bottom driveway. Then text the office to say you have arrived.',
  },
  {
    question: 'Can I meet online, or mix online and in-person sessions?',
    answer:
      'Yes, to both. In-person sessions are Monday to Thursday in Fort Thomas, and online sessions are on Fridays for clients in Kentucky or Ohio. You can combine them when times are open and it suits the work.',
  },
];

export function faqSchema(faq: Array<{ question: string; answer: string }>) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faq.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };
}

export function breadcrumbSchema(items: Array<{ name: string; url: string }>) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

/** Structured data for a content page. `crumbs` excludes Home. */
export function contentSchema(
  page: ContentPage,
  crumbs: Array<{ name: string; path: string }>,
) {
  const url = `${SITE_URL}${page.path}`;
  const kelly = { '@id': `${SITE_URL}/#kelly` };
  const business = { '@id': `${SITE_URL}/#business` };

  let main: Record<string, unknown>;
  if (page.kind === 'article') {
    // Credited to the practice, not to Kelly, until she has reviewed the text.
    main = {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: page.h1,
      description: page.metaDescription,
      image: `${SITE_URL}/og.png`,
      mainEntityOfPage: url,
      datePublished: page.updated,
      dateModified: page.updated,
      author: business,
      publisher: business,
    };
  } else if (page.kind === 'approach' || page.kind === 'insurance') {
    main = {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      name: page.h1,
      description: page.metaDescription,
      url,
      dateModified: page.updated,
      about: page.name,
    };
  } else {
    main = {
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: page.name,
      serviceType: page.kind === 'specialty' ? page.name : 'Psychotherapy',
      description: page.metaDescription,
      url,
      provider: [business, kelly],
      areaServed: page.kind === 'area' ? page.name : ['Kentucky', 'Ohio'],
    };
  }

  return [
    main,
    faqSchema(page.faq),
    breadcrumbSchema([
      { name: 'Home', url: SITE_URL },
      ...crumbs.map((c) => ({ name: c.name, url: `${SITE_URL}${c.path}` })),
    ]),
  ];
}

export const siteSchema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      name: 'Kelly Baker Curry, LCSW',
      url: SITE_URL,
      description:
        'Therapy in Fort Thomas, Kentucky, for individuals, couples, families, and co-parents, with services for clients in Kentucky and Ohio.',
      inLanguage: 'en-US',
    },
    {
      '@type': 'ProfessionalService',
      '@id': `${SITE_URL}/#business`,
      name: 'Kelly Baker Curry, LCSW',
      url: SITE_URL,
      image: `${SITE_URL}/og.png`,
      logo: `${SITE_URL}/icon.svg`,
      ...(PHONE ? { telephone: PHONE } : {}),
      email: EMAIL,
      hasMap:
        'https://www.google.com/maps/search/?api=1&query=337%20Tower%20Hill%20Road%20Fort%20Thomas%20KY%2041075',
      openingHoursSpecification: [
        {
          '@type': 'OpeningHoursSpecification',
          dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday'],
          opens: '09:00',
          closes: '18:00',
        },
      ],
      priceRange: '$150-$225',
      description:
        'Kelly Baker Curry, MSW, MEd, LCSW provides individual therapy, couples therapy, family therapy, and coparenting therapy in Fort Thomas, Kentucky, serving clients in Kentucky and Ohio.',
      address: {
        '@type': 'PostalAddress',
        streetAddress: '337 Tower Hill Road',
        addressLocality: 'Fort Thomas',
        addressRegion: 'KY',
        postalCode: '41075',
        addressCountry: 'US',
      },
      areaServed: ['Fort Thomas, KY', 'Northern Kentucky', 'Kentucky', 'Ohio'],
      founder: {
        '@id': `${SITE_URL}/#kelly`,
      },
      knowsAbout: [
        'Individual therapy',
        'Couples therapy',
        'Family therapy',
        'Anxiety therapy',
        'Grief counseling',
        'Trauma therapy',
        'Relationship stress',
        'CBT',
        'ACT',
        'EFT',
      ],
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Therapy services',
        itemListElement: [
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: 'Individual Therapy',
              url: `${SITE_URL}/services/individual-therapy`,
            },
          },
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: 'Couples Therapy',
              url: `${SITE_URL}/services/couples-therapy`,
            },
          },
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: 'Family Therapy',
              url: `${SITE_URL}/services/family-therapy`,
            },
          },
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: 'Coparenting Therapy',
              url: `${SITE_URL}/services/coparenting-therapy`,
            },
          },
        ],
      },
    },
    {
      '@type': 'Person',
      '@id': `${SITE_URL}/#kelly`,
      name: 'Kelly Baker Curry',
      honorificSuffix: 'MSW, MEd, LCSW',
      jobTitle: 'Licensed Clinical Social Worker',
      url: `${SITE_URL}/about`,
      hasCredential: [
        {
          '@type': 'EducationalOccupationalCredential',
          credentialCategory: 'license',
          name: 'Licensed Clinical Social Worker (LCSW), Kentucky',
          identifier: '254297',
        },
        {
          '@type': 'EducationalOccupationalCredential',
          credentialCategory: 'license',
          name: 'Licensed Independent Social Worker (LISW), Ohio',
          identifier: 'I.2304547',
        },
      ],
      worksFor: {
        '@id': `${SITE_URL}/#business`,
      },
      alumniOf: {
        '@type': 'CollegeOrUniversity',
        name: 'Northern Kentucky University',
      },
      areaServed: ['Fort Thomas, KY', 'Northern Kentucky', 'Kentucky', 'Ohio'],
      knowsAbout: [
        'Individual therapy',
        'Couples therapy',
        'Family therapy',
        'Anxiety',
        'Grief',
        'Trauma',
        'Relationship stress',
        'CBT',
        'ACT',
        'EFT',
      ],
    },
  ],
};
