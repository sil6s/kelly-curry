import { BUSINESS_NAME, EMAIL, PHONE, SITE_URL } from './practice';
import { serviceDetails } from './serviceDetails';

/** Kept apart from seo.ts, which client pages import, so service text stays out of their bundles. */
export const siteSchema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      name: BUSINESS_NAME,
      url: SITE_URL,
      description:
        'Individual therapy, family therapy, couples therapy, and coparenting therapy or divorce support in Fort Thomas, Kentucky, and online in Kentucky and Ohio.',
      inLanguage: 'en-US',
    },
    {
      '@type': 'ProfessionalService',
      '@id': `${SITE_URL}/#business`,
      name: BUSINESS_NAME,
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
        'Kelly Baker Curry, MSW, MEd, LCSW provides individual therapy, family therapy, couples therapy, and coparenting therapy or divorce support in Fort Thomas, Kentucky, serving clients in Kentucky and Ohio.',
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
        'Coparenting therapy',
        'Divorce support',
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
        itemListElement: serviceDetails.map((service) => ({
          '@type': 'Offer',
          price: service.rate.replace('$', ''),
          priceCurrency: 'USD',
          description: `${service.payment}. ${service.rate} ${service.rateNote}.`,
          itemOffered: {
            '@type': 'Service',
            name: service.officialName,
            url: `${SITE_URL}/services/${service.slug}`,
          },
        })),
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
        'Coparenting therapy',
        'Divorce support',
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
