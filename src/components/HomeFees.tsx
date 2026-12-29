import Link from 'next/link';
import styles from '../styles/Website.module.css';
import InsuranceLogos from './InsuranceLogos';
import { RELATIONSHIP_COVERAGE_HREF } from './RelationshipCoverage';

const RATES = [
  { name: 'Individual', rate: '$150', note: 'Insurance or self-pay' },
  { name: 'Couples', rate: '$175', note: 'Self-pay' },
  { name: 'Family', rate: '$200', note: 'Self-pay' },
  { name: 'Coparenting or divorce support', rate: '$225', note: 'Self-pay' },
];

/** The short version. The full details live on /fees-insurance. */
export default function HomeFees() {
  return (
    <section className={styles['kbc-page-section-wrap']} id="fees">
      <div className={styles['kbc-page-inner']}>
        <div className={styles['kbc-care-header']}>
          <h2 className={styles['kbc-h2']}>
            Clear fees, <em>no surprises</em>
          </h2>
          <p className={styles['kbc-body']}>
            Every session is 50 minutes. Kelly accepts these insurance plans for
            individual therapy.
          </p>
        </div>
        <dl className={styles['kbc-rates']}>
          {RATES.map((item) => (
            <div key={item.name}>
              <dt>{item.name}</dt>
              <dd>
                <strong>{item.rate}</strong>
                {item.note}
              </dd>
            </div>
          ))}
        </dl>
        <div className={styles['kbc-home-logos']}>
          <InsuranceLogos />
        </div>
        <p className={styles['kbc-home-links']}>
          <Link href="/fees-insurance" className={styles['kbc-text-link']}>
            See all fees and ways to pay
          </Link>
          <Link
            href={RELATIONSHIP_COVERAGE_HREF}
            className={styles['kbc-text-link']}
          >
            Why couples and family therapy is self-pay
          </Link>
        </p>
      </div>
    </section>
  );
}
