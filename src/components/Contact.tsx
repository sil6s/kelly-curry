import Link from 'next/link';
import styles from '../styles/Website.module.css';
import { SectionEyebrow } from './Atoms';
import ConsultationFlow from './ConsultationFlow';

export default function Contact() {
  return (
    <section className={styles['kbc-contact']} id="contact">
      <div className={styles['kbc-contact-stacked']}>
        <div className={styles['kbc-contact-text']}>
          <SectionEyebrow>Request an Appointment</SectionEyebrow>
          <h2 className={styles['kbc-h2']}>
            There’s no wrong pace <em>for&nbsp;healing.</em>
          </h2>
          <p className={styles['kbc-body']}>
            You do not need to have everything figured out. Choose the kind of
            support you are looking for, and Kelly will follow up about fit,
            open times, and next steps.
          </p>
        </div>

        <ConsultationFlow />

        <div className={styles['kbc-contact-alt']}>
          <span>Not ready to use the form?</span>
          <Link href="/contact" className={styles['kbc-link-quiet']}>
            Ask a question first
          </Link>
        </div>
      </div>
    </section>
  );
}
