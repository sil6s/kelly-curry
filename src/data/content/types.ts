import type { AppointmentServiceType } from '../../components/ConsultationFlow';

export type ContentSection = {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
};

export type ContentPage = {
  path: string;
  kind: 'specialty' | 'approach' | 'area' | 'online' | 'article' | 'insurance';
  /** For insurance pages: the plan's `value` in data/insurance.ts. */
  plan?: string;
  /** Short label for cards, breadcrumbs, and menus. */
  name: string;
  h1: string;
  seoTitle: string;
  metaDescription: string;
  /** One-sentence teaser used on cards. */
  summary: string;
  /** Opening copy. Should answer the page's main question directly. */
  lead: string;
  checklist?: { title: string; items: string[] };
  sections: ContentSection[];
  faq: Array<{ question: string; answer: string }>;
  /** Paths of related pages, resolved to cards. */
  related: string[];
  sources: Array<{ label: string; href: string }>;
  service?: AppointmentServiceType;
  /** ISO date of the last meaningful content change. */
  updated: string;
};
