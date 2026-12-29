import Image from 'next/image';
import Link from 'next/link';
import { INSURANCE_PLANS } from '../data/insurance';
import styles from '../styles/Website.module.css';

type Plan = (typeof INSURANCE_PLANS)[number];

export function InsuranceLogo({ plan }: { plan: Plan }) {
  return (
    <div
      className={`${styles['kbc-insurance-logo']} ${
        plan.onDark ? styles['kbc-insurance-logo-dark'] : ''
      }`}
    >
      {plan.logo ? (
        <Image
          src={plan.logo}
          alt={`${plan.name} logo`}
          fill
          sizes="200px"
          unoptimized
        />
      ) : (
        <span className={styles['kbc-insurance-wordmark']} aria-hidden="true">
          {plan.name}
        </span>
      )}
    </div>
  );
}

export default function InsuranceLogos() {
  return (
    <ul className={styles['kbc-insurance-cards-row']}>
      {INSURANCE_PLANS.map((plan) => (
        <li key={plan.value}>
          <Link href={plan.page} className={styles['kbc-insurance-card']}>
            <InsuranceLogo plan={plan} />
            <span className={styles['kbc-insurance-card-name']}>
              {plan.name}
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
