import InsuranceLogos from './InsuranceLogos';
import { RELATIONSHIP_COVERAGE_HREF } from './RelationshipCoverage';
import { SectionEyebrow } from './Atoms';
import styles from '../styles/Website.module.css';

const FEES = [
  {
    amount: '$150',
    label: 'Individual Therapy',
    sub: '50 minutes',
    included:
      'Weekly support for anxiety, grief, transitions, and self understanding.',
  },
  {
    amount: '$175',
    label: 'Couples Therapy',
    sub: '50 minutes',
    payOnly: 'Self-pay only',
    included: 'Emotionally focused sessions for connection and communication.',
  },
  {
    amount: '$200',
    label: 'Family Therapy',
    sub: '50 minutes',
    payOnly: 'Self-pay only',
    included: 'Collaborative care for parents, teens, and family systems.',
  },
  {
    amount: '$225',
    label: 'Coparenting Therapy or Divorce Support',
    sub: '50 minutes',
    payOnly: 'Self-pay only',
    included:
      'Structured support for communication, boundaries, and shared parenting decisions.',
  },
];

const PAYMENT_METHODS = [
  {
    name: 'Credit / Debit Cards',
    icon: (
      <svg viewBox="0 0 32 32" aria-hidden="true">
        <rect
          x="4"
          y="8"
          width="24"
          height="16"
          rx="3"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        />
        <path d="M4 13 H28" stroke="currentColor" strokeWidth="2" />
        <rect
          x="8"
          y="18"
          width="6"
          height="2.5"
          rx="1"
          fill="currentColor"
          opacity="0.5"
        />
      </svg>
    ),
  },
  {
    name: 'HSA / FSA',
    icon: (
      <svg viewBox="0 0 32 32" aria-hidden="true">
        <path
          d="M16 4 L28 10 L28 18 C28 23, 22 27, 16 29 C10 27, 4 23, 4 18 L4 10 Z"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <rect
          x="13.5"
          y="11"
          width="5"
          height="10"
          rx="1"
          fill="currentColor"
          opacity="0.45"
        />
        <rect
          x="11"
          y="13.5"
          width="10"
          height="5"
          rx="1"
          fill="currentColor"
          opacity="0.45"
        />
      </svg>
    ),
  },
  {
    name: 'ACH Bank Transfer',
    icon: (
      <svg viewBox="0 0 32 32" aria-hidden="true">
        <path
          d="M4 13 L16 6 L28 13"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <rect
          x="4"
          y="13"
          width="24"
          height="2"
          fill="currentColor"
          opacity="0.35"
        />
        <rect
          x="7"
          y="15"
          width="3"
          height="9"
          fill="currentColor"
          opacity="0.45"
        />
        <rect
          x="14.5"
          y="15"
          width="3"
          height="9"
          fill="currentColor"
          opacity="0.45"
        />
        <rect
          x="22"
          y="15"
          width="3"
          height="9"
          fill="currentColor"
          opacity="0.45"
        />
        <rect
          x="4"
          y="24"
          width="24"
          height="2"
          rx="1"
          fill="currentColor"
          opacity="0.35"
        />
      </svg>
    ),
  },
  {
    name: 'Cash or Check',
    icon: (
      <svg viewBox="0 0 32 32" aria-hidden="true">
        <rect
          x="3"
          y="9"
          width="26"
          height="14"
          rx="3"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        />
        <circle
          cx="16"
          cy="16"
          r="4"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
        />
        <circle cx="7" cy="16" r="2" fill="currentColor" opacity="0.3" />
        <circle cx="25" cy="16" r="2" fill="currentColor" opacity="0.3" />
      </svg>
    ),
  },
];

export default function Fees() {
  return (
    <section className={styles['kbc-fees']} id="fees">
      <div className={styles['kbc-fees-header']}>
        <SectionEyebrow>Fees & Insurance</SectionEyebrow>
        <h2 className={styles['kbc-h2']}>
          Clear rates. <em>Honest</em> billing.
        </h2>
        <p className={`${styles['kbc-body']} ${styles['kbc-fees-intro']}`}>
          Most clients begin with weekly sessions. Sessions are billed at the
          rates below. Kelly is in network with several major insurers for
          individual therapy, and can provide a superbill for any service if you
          want to request out-of-network reimbursement.
        </p>
      </div>
      <div className={styles['kbc-fees-grid']}>
        {FEES.map((f) => (
          <div key={f.label} className={styles['kbc-fee-block']}>
            <div className={styles['kbc-fee-label']}>{f.label}</div>
            <div className={styles['kbc-fee-amount']}>{f.amount}</div>
            <div className={styles['kbc-fee-sub']}>{f.sub}</div>
            {'payOnly' in f && f.payOnly ? (
              <div className={styles['kbc-service-pay-label']}>{f.payOnly}</div>
            ) : null}
            <div className={styles['kbc-fee-included']}>
              <span>What&rsquo;s included</span>
              {f.included}
            </div>
          </div>
        ))}
      </div>
      <div className={styles['kbc-payment-insurance']}>
        <h3 className={styles['kbc-payment-title']}>Payment &amp; Insurance</h3>
        <div className={styles['kbc-payment-grid']}>
          <div>
            <div className={styles['kbc-insurance-label']}>
              Accepted Insurance for Individual Therapy
            </div>
            <InsuranceLogos />
          </div>
          <div>
            <div className={styles['kbc-insurance-label']}>Payment Methods</div>
            <div className={styles['kbc-payment-cards-row']}>
              {PAYMENT_METHODS.map((method) => (
                <div key={method.name} className={styles['kbc-payment-card']}>
                  <div className={styles['kbc-payment-card-icon']}>
                    {method.icon}
                  </div>
                  <span className={styles['kbc-payment-card-name']}>
                    {method.name}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
        <p className={styles['kbc-payment-note']}>
          Choose your plan to see how it works here. Final cost depends on your
          insurance plan. Self-pay rates are available.
        </p>
        <a
          href={RELATIONSHIP_COVERAGE_HREF}
          className={`${styles['kbc-link-quiet']} ${styles['kbc-coverage-link']}`}
        >
          Why couples and family therapy is self-pay
        </a>
      </div>
    </section>
  );
}
