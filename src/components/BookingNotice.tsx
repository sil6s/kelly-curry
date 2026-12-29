import Link from 'next/link';
import { PHONE, PHONE_HREF } from '../data/practice';
import styles from '../styles/Website.module.css';

/**
 * Points visitors to the booking page, which explains each step before they
 * leave for SimplePractice. `onLeave` closes the dialog when the notice is shown in one.
 */
export default function BookingNotice({ onLeave }: { onLeave?: () => void }) {
  return (
    <div className={styles['kbc-booking']}>
      <p className={styles['kbc-body']}>
        New clients request a time online through SimplePractice, the secure
        service Kelly uses for scheduling. The booking page walks you through
        each step first.
      </p>
      <Link href="/book" className={styles['kbc-pill']} onClick={onLeave}>
        Book an appointment
      </Link>
      <p className={styles['kbc-booking-note']}>
        Don’t see the service you need, or have a question first?{' '}
        {PHONE && PHONE_HREF ? (
          <>
            Call or text{' '}
            <a href={PHONE_HREF} className={styles['kbc-text-link']}>
              {PHONE}
            </a>{' '}
            or{' '}
          </>
        ) : null}
        <Link
          href="/contact#general-contact-form"
          className={styles['kbc-text-link']}
          onClick={onLeave}
        >
          send a message
        </Link>
        .
      </p>
      <p className={styles['kbc-booking-note']}>
        Online requests are not for emergencies. If you are in crisis, call or
        text 988, or call 911.
      </p>
    </div>
  );
}
