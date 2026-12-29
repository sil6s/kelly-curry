import Link from 'next/link';
import { SectionEyebrow } from './Atoms';
import styles from '../styles/Website.module.css';

export const RELATIONSHIP_COVERAGE_HREF =
  '/fees-insurance#couples-family-insurance';

export default function RelationshipCoverage() {
  return (
    <section
      className={`${styles['kbc-page-section-wrap']} ${styles['kbc-coverage']}`}
      id="couples-family-insurance"
    >
      <div className={styles['kbc-page-split-section']}>
        <div>
          <SectionEyebrow>Couples &amp; Family Therapy</SectionEyebrow>
          <h2 className={styles['kbc-page-h2']}>
            Why we don’t accept insurance for couples and family therapy
          </h2>
          <p className={styles['kbc-coverage-quote']}>
            Your relationship is the client, <em>not just one person.</em>
          </p>
        </div>
        <div className={styles['kbc-page-copy-stack']}>
          <p className={styles['kbc-body']}>
            We accept some insurance plans for individual therapy. Couples,
            family, coparenting, and divorce support sessions are self-pay, and
            we want to be open about why.
          </p>
          <h3>What insurance covers</h3>
          <p className={styles['kbc-body']}>
            Health insurance generally covers treatment of a diagnosed mental
            health disorder in one specific person. Relationship distress,
            communication issues, and family conflict are not classified as
            mental health disorders, so most plans do not cover them on their
            own.
          </p>
          <h3>What billing it would require</h3>
          <p className={styles['kbc-body']}>
            To bill insurance for a couples or family session, a therapist
            generally has to name one person as the “identified patient,” give
            them a mental health diagnosis that becomes part of their medical
            record, and show that the session is medically necessary to treat
            that one person. Billing it any other way can violate insurance
            rules and ethical guidelines.
          </p>
          <h3>Why we keep it self-pay</h3>
          <p className={styles['kbc-body']}>
            That model can work well for individual care. In couples and family
            work, the focus is the relationship. Keeping these sessions self-pay
            lets us:
          </p>
          <ul className={styles['kbc-coverage-list']}>
            <li>Uphold strict ethical standards</li>
            <li>Keep unnecessary diagnoses out of your medical records</li>
            <li>Shape sessions around your relationship’s goals</li>
          </ul>
          <h3>If you want to use out-of-network benefits</h3>
          <p className={styles['kbc-body']}>
            Kelly can provide a{' '}
            <Link
              href="/resources/what-is-a-superbill"
              className={styles['kbc-text-link']}
            >
              superbill
            </Link>
            , an itemized receipt you send to your insurer yourself, for couples
            and family sessions too. Insurers usually require a diagnosis for
            one person on a superbill, and your plan decides whether it pays
            anything back. Call them first, and talk with Kelly about what it
            would mean for your records.
          </p>
          <p className={styles['kbc-body']}>
            <Link
              href="/resources/does-insurance-cover-couples-therapy"
              className={styles['kbc-text-link']}
            >
              What to ask your plan about couples therapy
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
}
