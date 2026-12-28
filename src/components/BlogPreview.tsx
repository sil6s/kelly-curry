import Link from 'next/link';
import { linkCard } from '../data/content';
import styles from '../styles/Website.module.css';
import { PathArt } from './Illustrations';

const PICKS = [
  '/resources/first-therapy-session',
  '/resources/ask-your-partner-to-try-couples-therapy',
  '/resources/panic-attack-or-anxiety',
].map(linkCard);

export default function BlogPreview() {
  return (
    <section className={styles['kbc-home-reading']} id="blog">
      <div className={styles['kbc-page-inner']}>
        <h2 className={styles['kbc-h2']}>
          Not ready yet? <em>Start with a little reading.</em>
        </h2>
        <ul className={`${styles['kbc-lines']} ${styles['kbc-lines-wide']}`}>
          {PICKS.map((pick) => (
            <li key={pick.href}>
              <h3>
                <Link href={pick.href}>{pick.title}</Link>
              </h3>
              <p>{pick.body}</p>
            </li>
          ))}
        </ul>
        <Link href="/resources" className={styles['kbc-care-link']}>
          See all therapy guides →
        </Link>
      </div>
      <PathArt className={styles['kbc-cta-art']} />
    </section>
  );
}
