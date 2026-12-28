import Link from 'next/link';
import { linkCard } from '../data/content';
import styles from '../styles/Website.module.css';

/** Renders `[label](href)` links inside page copy. Broken internal links throw. */
export default function RichText({ text }: { text: string }) {
  return (
    <>
      {text.split(/(\[[^\]]+\]\([^)]+\))/).map((part, index) => {
        const match = /^\[([^\]]+)\]\(([^)]+)\)$/.exec(part);
        if (!match) return part;
        const [, label, href] = match;
        if (href.startsWith('/')) {
          linkCard(href.split('#')[0]);
          return (
            <Link key={index} href={href} className={styles['kbc-text-link']}>
              {label}
            </Link>
          );
        }
        return (
          <a
            key={index}
            href={href}
            target="_blank"
            rel="noreferrer"
            className={styles['kbc-text-link']}
          >
            {label}
          </a>
        );
      })}
    </>
  );
}
