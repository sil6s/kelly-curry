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

export const EMAIL = 'contact@kbc-therapy.com';

/**
 * SimplePractice Client Portal, for existing clients only. The /portal redirect
 * in next.config.js must use the same address.
 */
export const PORTAL_URL = 'https://kbc-therapy.clientsecure.me';
