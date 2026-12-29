import { serviceDetails } from '../serviceDetails';
import { divorceCounseling, nearbyAreas } from './areas';
import { approaches } from './approaches';
import { articles as earlierArticles } from './articles';
import { guides } from './guides';
import { posts } from './posts';
import { insurancePages } from './insurance';
import { areas as mainAreas, onlineTherapy } from './local';
import { specialties as mainSpecialties } from './specialties';
import type { ContentPage } from './types';

const areas = [...mainAreas, ...nearbyAreas];
const specialties = [...mainSpecialties, divorceCounseling];
const articles = [...guides, ...posts, ...earlierArticles];

export {
  approaches,
  areas,
  articles,
  insurancePages,
  onlineTherapy,
  specialties,
};

export const contentPages: ContentPage[] = [
  ...specialties,
  ...approaches,
  ...areas,
  onlineTherapy,
  ...insurancePages,
  ...articles,
];

export function getContentPage(path: string) {
  return contentPages.find((page) => page.path === path);
}

export type LinkCard = {
  href: string;
  title: string;
  body: string;
  link?: string;
};

const CORE_LINKS: LinkCard[] = [
  {
    href: '/book',
    title: 'Book an appointment',
    body: 'Each booking step explained, and what to have ready.',
  },
  {
    href: '/areas-served',
    title: 'Areas served',
    body: 'Drive times and ways to meet across Northern Kentucky and Cincinnati.',
  },
  {
    href: '/about',
    title: 'About Kelly',
    body: 'Training, licenses, and what it is like to work together.',
  },
  {
    href: '/approach',
    title: 'Kelly’s approach',
    body: 'Warm, direct, relationship-centered therapy.',
  },
  {
    href: '/services',
    title: 'Therapy services',
    body: 'Compare individual, couples, family, and coparenting therapy or divorce support.',
  },
  {
    href: '/fees-insurance',
    title: 'Fees & insurance',
    body: 'Session rates, insurance plans, and ways to pay.',
  },
  {
    href: '/patient-resources',
    title: 'Patient resources',
    body: 'Intake, consent, privacy, and telehealth forms.',
  },
  {
    href: '/contact',
    title: 'Contact the office',
    body: 'Ask a question or request an appointment.',
  },
];

/** Throws on an unknown path so a broken internal link fails the build. */
export function linkCard(path: string): LinkCard {
  const page = getContentPage(path);
  if (page) return { href: path, title: page.name, body: page.summary };

  const service = serviceDetails.find((s) => `/services/${s.slug}` === path);
  if (service) {
    return { href: path, title: service.title, body: service.heroCopy };
  }

  const core = CORE_LINKS.find((link) => link.href === path);
  if (core) return core;

  throw new Error(`Unknown internal link: ${path}`);
}
