import type { ReactNode } from 'react';
import type { Metadata } from 'next';
import localFont from 'next/font/local';
import JsonLd from '@/src/components/JsonLd';
import { pageMetadata } from '@/src/data/metadata';
import { SITE_URL } from '@/src/data/practice';
import { siteSchema } from '@/src/data/siteSchema';
import './globals.css';

// Self-hosted: next/font/google fails the build when its fetch from Google
// Fonts returns a URL it cannot parse.
const playfairDisplay = localFont({
  display: 'swap',
  variable: '--font-playfair',
  src: [
    {
      path: '../node_modules/@fontsource/playfair-display/files/playfair-display-latin-400-normal.woff2',
      weight: '400',
      style: 'normal',
    },
    {
      path: '../node_modules/@fontsource/playfair-display/files/playfair-display-latin-400-italic.woff2',
      weight: '400',
      style: 'italic',
    },
    {
      path: '../node_modules/@fontsource/playfair-display/files/playfair-display-latin-500-normal.woff2',
      weight: '500',
      style: 'normal',
    },
    {
      path: '../node_modules/@fontsource/playfair-display/files/playfair-display-latin-500-italic.woff2',
      weight: '500',
      style: 'italic',
    },
  ],
});

const dmSans = localFont({
  display: 'swap',
  variable: '--font-dm-sans',
  src: [
    {
      path: '../node_modules/@fontsource/dm-sans/files/dm-sans-latin-400-normal.woff2',
      weight: '400',
      style: 'normal',
    },
    {
      path: '../node_modules/@fontsource/dm-sans/files/dm-sans-latin-500-normal.woff2',
      weight: '500',
      style: 'normal',
    },
  ],
});

// Deliberately no `alternates` here: a canonical set in the root layout is
// inherited by every page without its own, marking it a homepage duplicate.
export const metadata: Metadata = {
  ...pageMetadata({
    path: '/',
    title: 'Therapist in Fort Thomas KY | Kelly Baker Curry, LCSW',
    description:
      'Individual, couples, and family therapy, plus coparenting therapy or divorce support, in Fort Thomas, KY and online. Kelly Baker Curry, LCSW.',
  }),
  alternates: undefined,
  metadataBase: new URL(SITE_URL),
};

export default function RootLayout({
  children,
}: Readonly<{ children: ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${playfairDisplay.variable} ${dmSans.variable}`}
    >
      <body>
        <JsonLd data={siteSchema} />
        {children}
      </body>
    </html>
  );
}
