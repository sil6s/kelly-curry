import Link from 'next/link';
import styles from '../styles/Website.module.css';
import { SectionEyebrow } from './Atoms';
import { StonesArt } from './Illustrations';

const POINTS = [
  {
    title: 'Trust comes first',
    body: 'Feeling safe with your therapist matters more than any technique, so that is where the work begins.',
  },
  {
    title: 'Honest, kind conversation',
    body: 'Kelly is warm and direct. There is no script, and there is no judgment.',
  },
  {
    title: 'Tools you can use',
    body: 'You will look at the patterns underneath, and practice something different for the week ahead.',
  },
];

export default function Approach() {
  return (
    <section className={styles['kbc-approach']} id="approach">
      <div className={styles['kbc-approach-grid']}>
        <figure className={styles['kbc-stones']}>
          <StonesArt className={styles['kbc-stones-art']} />
          <figcaption>
            Steady ground, <em>one stone at&nbsp;a&nbsp;time.</em>
          </figcaption>
        </figure>
        <div className={styles['kbc-approach-text']}>
          <SectionEyebrow>Kelly’s Approach</SectionEyebrow>
          <h2 className={styles['kbc-h2']}>
            Therapy is a <em>relationship</em> before it is anything else.
          </h2>
          <ul className={styles['kbc-lines']}>
            {POINTS.map((point) => (
              <li key={point.title}>
                <h3>{point.title}</h3>
                <p>{point.body}</p>
              </li>
            ))}
          </ul>
          <Link href="/approach" className={styles['kbc-care-link']}>
            How Kelly works →
          </Link>
        </div>
      </div>
    </section>
  );
}
