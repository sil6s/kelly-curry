import styles from '../styles/Website.module.css';
import { SectionEyebrow } from './Atoms';
import BookingNotice from './BookingNotice';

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
            You do not need to have everything figured out. Request a time
            online, or reach out with a question first.
          </p>
        </div>
        <BookingNotice />
      </div>
    </section>
  );
}
