import Link from 'next/link';
import { SectionEyebrow } from '../components/Atoms';
import { Breadcrumbs } from '../components/ContentPageView';
import CtaBand from '../components/CtaBand';
import JsonLd from '../components/JsonLd';
import PageHero from '../components/PageHero';
import PageShell from '../components/PageShell';
import PortalLink from '../components/PortalLink';
import SoftIcon, { type SoftIconName } from '../components/SoftIcon';
import { PHONE, PHONE_HREF } from '../data/practice';
import { bookingFaq, breadcrumbSchema, faqSchema, SITE_URL } from '../data/seo';
import styles from '../styles/Website.module.css';

const READY: Array<{ icon: SoftIconName; label: string }> = [
  {
    icon: 'clock',
    label: 'Your calendar, and your partner’s if they are coming',
  },
  {
    icon: 'card',
    label: 'Photos of your insurance card, front and back, if you are using it',
  },
  { icon: 'chat', label: 'A few words about what brings you in' },
];

function BookButton() {
  return (
    <PortalLink
      className={`${styles['kbc-pill']} ${styles['kbc-book-button']}`}
    >
      Book your appointment
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M5 12h14M13 6l6 6-6 6" />
      </svg>
    </PortalLink>
  );
}

function CallLine({ lead }: { lead: string }) {
  return (
    <>
      {lead}{' '}
      {PHONE && PHONE_HREF ? (
        <>
          call or text{' '}
          <a
            href={PHONE_HREF}
            className={`${styles['kbc-text-link']} ${styles['kbc-nowrap']}`}
          >
            {PHONE}
          </a>
          , or{' '}
        </>
      ) : null}
      <Link
        href="/contact#general-contact-form"
        className={styles['kbc-text-link']}
      >
        send a message
      </Link>
      .
    </>
  );
}

/** Walks new clients through SimplePractice before sending them there. */
export default function BookPage() {
  return (
    <PageShell>
      <JsonLd
        data={[
          faqSchema(bookingFaq),
          breadcrumbSchema([
            { name: 'Home', url: SITE_URL },
            { name: 'Book', url: `${SITE_URL}/book` },
          ]),
        ]}
      />
      <PageHero path="/book">
        <Breadcrumbs items={[{ name: 'Book', path: '/book' }]} />
        <SectionEyebrow>New Clients</SectionEyebrow>
        <h1 className={`${styles['kbc-h1']} ${styles['kbc-content-h1']}`}>
          Book your first appointment
        </h1>
        <p className={`${styles['kbc-body']} ${styles['kbc-content-lead']}`}>
          You will request a time through SimplePractice, the secure service
          Kelly uses for scheduling. Here is what each step looks like, so
          nothing catches you off guard.
        </p>
        <div className={styles['kbc-book-cta']}>
          <BookButton />
          <p>
            Opens Kelly’s secure SimplePractice page in a new tab.{' '}
            <a href="#steps" className={styles['kbc-text-link']}>
              See the steps first
            </a>
          </p>
        </div>
      </PageHero>

      <section className={styles['kbc-page-section-wrap']} id="steps">
        <div className={`${styles['kbc-page-inner']} ${styles['kbc-book']}`}>
          <div>
            <h2 className={styles['kbc-page-h2']}>How to book, step by step</h2>
            <ol className={styles['kbc-directions-steps']}>
              <li>
                <h3>Choose “I’m a New Client”</h3>
                <p>
                  Open the booking page with the button below, then pick the
                  green “I’m a New Client” button. You do not need an account.
                </p>
                <div className={styles['kbc-book-cta']}>
                  <BookButton />
                </div>
              </li>
              <li>
                <h3>Select your service</h3>
                <p>
                  Choose the type of session you want, then an office visit or
                  video if you are asked.
                </p>
                <p className={styles['kbc-book-note']}>
                  <strong>Using insurance?</strong> It can only be used for
                  individual therapy. Couples, family, coparenting, and divorce
                  support sessions are self-pay.{' '}
                  <Link href="/fees-insurance">See fees and plans</Link>
                </p>
                <p>
                  <CallLine lead="If your service is not listed," />
                </p>
              </li>
              <li>
                <h3>Pick a day and time</h3>
                <p>
                  Open days show in green on the calendar. Click one to see its
                  times. If nothing works for you, choose “Join Waitlist.”
                </p>
              </li>
              <li>
                <h3>Answer a few questions</h3>
                <p>
                  A short prescreener asks why you are seeking care and about
                  any past treatment. Check whatever fits. You can explain the
                  rest in person.
                </p>
              </li>
              <li>
                <h3>Say how you will pay</h3>
                <p>
                  If you are using insurance for individual therapy, have your
                  card ready. You will enter your plan details and upload photos
                  of the front and back as a JPG, PNG, or PDF.
                </p>
              </li>
              <li>
                <h3>Add your contact details and send</h3>
                <p>
                  This sends Kelly a request. She will follow up with you about
                  fit and next steps.
                </p>
              </li>
            </ol>
            <div className={styles['kbc-book-finish']}>
              <h3>That’s it. Ready to pick a time?</h3>
              <BookButton />
            </div>
          </div>

          <aside className={styles['kbc-book-ready']}>
            <h2>Have this ready</h2>
            <ul>
              {READY.map((item) => (
                <li key={item.label}>
                  <SoftIcon name={item.icon} />
                  {item.label}
                </li>
              ))}
            </ul>
            <BookButton />
            <p>
              Already a client? Use the same link and choose “I’m an Existing
              Client.”
            </p>
          </aside>
        </div>
      </section>

      <section className={styles['kbc-page-section-wrap-linen']}>
        <div className={styles['kbc-page-inner']}>
          <h2 className={styles['kbc-page-h2']}>Questions about booking</h2>
          <div className={styles['kbc-faq-list']}>
            {bookingFaq.map((item) => (
              <details className={styles['kbc-faq-item']} key={item.question}>
                <summary>{item.question}</summary>
                <p>{item.answer}</p>
              </details>
            ))}
          </div>
          <p className={styles['kbc-booking-note']}>
            Online requests are not for emergencies. If you are in crisis, call
            or text 988, or call 911.
          </p>
        </div>
      </section>

      <CtaBand
        title="Ready when you are"
        body="Choose “I’m a New Client” on the next page, and follow the steps from there."
      >
        <BookButton />
        <Link href="/contact" className={styles['kbc-link-quiet']}>
          Ask a question first
        </Link>
      </CtaBand>
    </PageShell>
  );
}
