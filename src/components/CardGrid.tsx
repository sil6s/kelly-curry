import Link from 'next/link';
import type { LinkCard } from '../data/content';
import TopicArch from './TopicArt';
import styles from '../styles/Website.module.css';

/** Illustrated links to other pages, shared by every page that has them. */
export default function CardGrid({ cards }: { cards: LinkCard[] }) {
  return (
    <div className={styles['kbc-care-grid']}>
      {cards.map((card) => (
        <Link
          key={card.href}
          href={card.href}
          className={styles['kbc-care-card']}
        >
          <TopicArch path={card.href} />
          <h3>{card.title}</h3>
          <p>{card.body}</p>
          <span className={styles['kbc-care-link']}>
            {card.link ?? 'Learn more'} →
          </span>
        </Link>
      ))}
    </div>
  );
}
