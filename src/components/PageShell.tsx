import Link from 'next/link';
import type { ReactNode } from 'react';
import Footer from './Footer';
import Header from './Header';
import styles from '../styles/Website.module.css';

export default function PageShell({ children }: { children: ReactNode }) {
  return (
    <>
      <Header />
      <main className={styles['kbc-page']}>{children}</main>
      <Footer />
    </>
  );
}

/** Leads to the booking page, which explains the steps before SimplePractice. */
export function RequestButton({
  children,
  quiet,
}: {
  children: ReactNode;
  /** An underlined link style, for when another button leads. */
  quiet?: boolean;
}) {
  return (
    <Link
      href="/book"
      className={styles[quiet ? 'kbc-link-quiet' : 'kbc-pill']}
    >
      {children}
    </Link>
  );
}
