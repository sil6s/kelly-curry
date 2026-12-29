import Link from 'next/link';
import { EMAIL, PHONE, PHONE_HREF } from '../data/practice';
import LogoMark from './LogoMark';
import PortalLink from './PortalLink';
import styles from '../styles/Website.module.css';

export default function Footer() {
  return (
    <footer className={styles['kbc-footer']}>
      <div className={styles['kbc-footer-grid']}>
        <div className={styles['kbc-footer-brand']}>
          <LogoMark className={styles['kbc-footer-logo-mark']} />
          <div className={styles['kbc-footer-wordmark']}>
            Kelly Baker Curry{' '}
            <span className={styles['kbc-nav-creds']}>MSW, MEd, LCSW</span>
          </div>
          <div className={styles['kbc-footer-descriptor']}>
            Therapist in Fort Thomas, KY
          </div>
          <div
            className={`${styles['kbc-footer-col']} ${styles['kbc-footer-contact']}`}
          >
            <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
            {PHONE && PHONE_HREF ? <a href={PHONE_HREF}>{PHONE}</a> : null}
          </div>
        </div>
        <div className={styles['kbc-footer-col']}>
          <div className={styles['kbc-footer-col-head']}>Practice</div>
          <Link href="/about">About</Link>
          <Link href="/services">Services</Link>
          <Link href="/approach">Approach</Link>
          <Link href="/fees-insurance">Fees &amp; Insurance</Link>
          <Link href="/patient-resources">Patient Resources</Link>
          <Link href="/resources">Therapy Blog</Link>
          <Link href="/contact">Contact</Link>
          <Link href="/book">Book an appointment</Link>
          <PortalLink />
        </div>
        <div className={styles['kbc-footer-col']}>
          <div className={styles['kbc-footer-col-head']}>Specialties</div>
          <Link href="/specialties/anxiety-therapy">Anxiety</Link>
          <Link href="/specialties/depression-therapy">Depression</Link>
          <Link href="/specialties/grief-counseling">Grief</Link>
          <Link href="/specialties/trauma-therapy">Trauma</Link>
          <Link href="/specialties/premarital-counseling">Premarital</Link>
          <Link href="/specialties/divorce-counseling">Divorce support</Link>
          <Link href="/specialties">All specialties</Link>
        </div>
        <div className={styles['kbc-footer-col']}>
          <div className={styles['kbc-footer-col-head']}>Location</div>
          <p>
            337 Tower Hill Rd
            <br />
            Fort Thomas, KY 41075
          </p>
          <p>Licensed in Kentucky and Ohio</p>
          <Link href="/areas-served/northern-kentucky">Northern Kentucky</Link>
          <Link href="/areas-served/cincinnati-ohio">
            Cincinnati &amp; Ohio
          </Link>
          <Link href="/areas-served/campbell-county-ky">Newport</Link>
          <Link href="/areas-served/covington-fort-mitchell-ky">Covington</Link>
          <Link href="/areas-served/florence-union-ky">Florence</Link>
          <Link href="/areas-served">All areas served</Link>
          <Link href="/online-therapy">Online therapy</Link>
        </div>
        <div className={styles['kbc-footer-col']}>
          <div className={styles['kbc-footer-col-head']}>Sessions</div>
          <p>Individual therapy: $150</p>
          <p>Couples therapy: $175</p>
          <p>Family therapy: $200</p>
          <p>Coparenting or divorce support: $225</p>
          <p>50-minute sessions</p>
          <p>Mon to Thu, 9am to 6pm</p>
          <p>Virtual sessions Friday</p>
        </div>
      </div>
      <div className={styles['kbc-footer-base']}>
        <div>© 2026 Kelly Baker Curry, LCSW</div>
        <div>Licensed in Kentucky and Ohio</div>
      </div>
    </footer>
  );
}
