import { linkCard } from '../data/content';
import { SectionEyebrow } from './Atoms';
import CardGrid from './CardGrid';
import styles from '../styles/Website.module.css';

const PICKS = [
  '/resources/in-person-or-online-therapy',
  '/resources/panic-attack-or-anxiety',
  '/resources/ask-your-partner-to-try-couples-therapy',
  '/resources/grief-during-the-holidays',
].map((path) => ({ ...linkCard(path), link: 'Read the guide' }));

export default function BlogPreview() {
  return (
    <section className={styles['kbc-page-section-wrap']} id="blog">
      <div className={styles['kbc-page-inner']}>
        <div className={styles['kbc-care-header']}>
          <SectionEyebrow>From the Blog</SectionEyebrow>
          <h2 className={styles['kbc-h2']}>
            Helpful reading, <em>whenever you need it.</em>
          </h2>
        </div>
        <CardGrid cards={PICKS} />
        <div className={styles['kbc-blog-all']}>
          <a href="/resources" className={styles['kbc-link-quiet']}>
            See all therapy guides
          </a>
        </div>
      </div>
    </section>
  );
}
