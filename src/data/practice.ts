/**
 * Single source of truth for practice details used in page copy, metadata, and
 * structured data. These must match the Google Business Profile and directory
 * listings (Psychology Today, etc.) exactly.
 */
export const SITE_URL = 'https://kbc-therapy.com';

/** Shown in the footer, contact page, office section, and structured data. */
export const PHONE: string | null = '(859) 802-2156';

export const PHONE_HREF: string | null = PHONE
  ? `tel:+1${(PHONE as string).replace(/\D/g, '')}`
  : null;

/** The one business name for titles, share cards, and structured data. */
export const BUSINESS_NAME = 'Kelly Baker Curry, LCSW';

export const EMAIL = 'contact@kbc-therapy.com';

/**
 * SimplePractice portal. Its first screen asks new and existing clients to pick
 * a path, so /book sends new clients here too. The /portal redirect
 * in next.config.js must use the same address.
 */
export const PORTAL_URL = 'https://kbc-therapy.clientsecure.me';
