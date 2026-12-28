import type { ReactNode } from 'react';
import TopicArch from './TopicArt';
import styles from '../styles/Website.module.css';

/** Page opening with copy on the left and the page's drawing on the right. */
export default function PageHero({
  path,
  children,
  art,
}: {
  path: string;
  children: ReactNode;
  /** Replaces the drawing, for example with a photo. */
  art?: ReactNode;
}) {
  return (
    <section className={styles['kbc-page-hero']}>
      <div
        className={`${styles['kbc-page-inner']} ${styles['kbc-hero-split']}`}
      >
        <div>{children}</div>
        <div className={styles['kbc-hero-art']}>
          {art ?? <TopicArch path={path} />}
        </div>
      </div>
    </section>
  );
}
