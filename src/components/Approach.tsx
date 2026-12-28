import { SectionEyebrow } from './Atoms';
import { StonesArt } from './Illustrations';
import styles from '../styles/Website.module.css';

const APPROACH_CARDS = [
  {
    title: 'Relationship-centered care',
    body: 'Sessions are grounded in the therapeutic relationship. Safety and trust come before anything else.',
  },
  {
    title: 'Honest, compassionate conversations',
    body: 'Direct, warm dialogue that meets you where you are — without judgment, without a script.',
  },
  {
    title: 'Practical support for change',
    body: 'Real tools alongside deeper insight, building healthier ways of relating and responding.',
  },
  {
    title: 'A pace that respects your story',
    body: 'No predetermined timeline. The work moves at a pace that feels safe and meaningful to you.',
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
          <SectionEyebrow>Our Approach</SectionEyebrow>
          <h2 className={styles['kbc-h2']}>
            Therapy is a <em>relationship</em> before it is anything else.
          </h2>
          <p className={styles['kbc-body']}>
            Sessions are grounded in the therapeutic relationship and may draw
            from CBT, ACT, EFT, and relational work as the work calls for them.
            The approach is practical, direct, and paced around trust.
          </p>
          <p className={styles['kbc-body']}>
            Over time the patterns become visible, and once they are visible
            they can change. The goal is not to fix you. The goal is to know
            you, and to help you know yourself.
          </p>

          <div className={styles['kbc-approach-cards']}>
            {APPROACH_CARDS.map((card) => (
              <div key={card.title} className={styles['kbc-approach-card']}>
                <div className={styles['kbc-approach-card-title']}>
                  {card.title}
                </div>
                <div className={styles['kbc-approach-card-body']}>
                  {card.body}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
