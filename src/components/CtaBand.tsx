import type { ReactNode } from 'react';
import { PathArt } from './Illustrations';
import { SectionEyebrow } from './Atoms';
import styles from '../styles/Website.module.css';

export default function CtaBand({
  title,
  body,
  children,
}: {
  title: string;
  body: string;
  /** Buttons and links. */
  children: ReactNode;
}) {
  return (
    <section className={styles['kbc-cta-band']}>
      <div className={styles['kbc-pace-text']}>
        <SectionEyebrow>Get Started</SectionEyebrow>
        <h2 className={styles['kbc-h2']}>{title}</h2>
        <p className={styles['kbc-body']}>{body}</p>
        <div className={styles['kbc-page-cta-actions']}>{children}</div>
      </div>
      <PathArt className={styles['kbc-cta-art']} />
    </section>
  );
}
