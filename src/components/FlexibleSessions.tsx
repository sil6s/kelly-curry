import CardGrid from './CardGrid';
import { SectionEyebrow } from './Atoms';
import styles from '../styles/Website.module.css';

const OPTIONS = [
  {
    href: '/areas-served/northern-kentucky',
    title: 'In person',
    body: 'Monday to Thursday, at Kelly’s home office in Fort Thomas.',
    link: 'Visit the office',
  },
  {
    href: '/online-therapy',
    title: 'Online',
    body: 'Video sessions on Fridays, from anywhere in Kentucky or Ohio.',
    link: 'How online sessions work',
  },
  {
    href: '/resources/in-person-or-online-therapy',
    title: 'A mix of both',
    body: 'Come in some weeks and meet by video on others, as times allow.',
    link: 'Which is right for you?',
  },
];

/** The three ways to meet. `linen` swaps the background to fit the page. */
export default function FlexibleSessions({ linen }: { linen?: boolean }) {
  return (
    <section
      className={
        styles[linen ? 'kbc-page-section-wrap-linen' : 'kbc-page-section-wrap']
      }
      id="ways-to-meet"
    >
      <div className={`${styles['kbc-page-inner']} ${styles['kbc-flexible']}`}>
        <div className={styles['kbc-care-header']}>
          <SectionEyebrow>Kentucky &amp; Ohio</SectionEyebrow>
          <h2 className={styles['kbc-h2']}>
            In-person therapy, online therapy, <em>or both.</em>
          </h2>
          <p className={styles['kbc-body']}>
            Kelly is licensed in Kentucky and Ohio, so therapy can bend around
            your week. Start one way and change later if your schedule, your
            commute, or your needs change.
          </p>
        </div>
        <CardGrid cards={OPTIONS} />
      </div>
    </section>
  );
}
