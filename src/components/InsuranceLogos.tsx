import Image from 'next/image';
import { INSURANCE_PLANS } from '../data/insurance';
import styles from '../styles/Website.module.css';

export default function InsuranceLogos() {
  return (
    <ul className={styles['kbc-insurance-cards-row']}>
      {INSURANCE_PLANS.map((plan) => (
        <li key={plan.value} className={styles['kbc-insurance-card']}>
          <div
            className={`${styles['kbc-insurance-logo']} ${
              plan.onDark ? styles['kbc-insurance-logo-dark'] : ''
            }`}
          >
            {/* Decorative: the plan name is printed underneath. */}
            <Image src={plan.logo} alt="" fill sizes="160px" unoptimized />
          </div>
          <span className={styles['kbc-insurance-card-name']}>{plan.name}</span>
        </li>
      ))}
    </ul>
  );
}
