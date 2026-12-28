import Image from 'next/image';
import Link from 'next/link';
import drivewayTurn from '../assets/images/driveway-turn.jpg';
import { SectionEyebrow } from '../components/Atoms';
import ExistingClients from '../components/ExistingClients';
import DrivewayMap from '../components/DrivewayMap';
import MessageForm from '../components/MessageForm';
import PageHero from '../components/PageHero';
import PageShell, { RequestButton } from '../components/PageShell';
import SoftIcon from '../components/SoftIcon';
import { breadcrumbSchema, contactFaq, faqSchema, SITE_URL } from '../data/seo';
import {
  CONTACT_EMAIL,
  CONTACT_PHONE,
  CONTACT_PHONE_HREF,
  DIRECTIONS_URL,
  OFFICE_ADDRESS_LINE_1,
  OFFICE_ADDRESS_LINE_2,
} from '../utils/contact';
import styles from '../styles/Website.module.css';

export default function ContactPage() {
  return (
    <PageShell>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([
            {
              '@context': 'https://schema.org',
              '@type': 'ContactPage',
              name: 'Contact Kelly Baker Curry, LCSW',
              url: `${SITE_URL}/contact`,
              description:
                'Contact Kelly Baker Curry, MSW, MEd, LCSW, a therapist in Fort Thomas, KY, for general office questions or appointment request next steps.',
              about: {
                '@id': `${SITE_URL}/#business`,
              },
            },
            faqSchema(contactFaq),
            breadcrumbSchema([
              { name: 'Home', url: SITE_URL },
              { name: 'Contact', url: `${SITE_URL}/contact` },
            ]),
          ]).replace(/</g, '\\u003c'),
        }}
      />
      <PageHero path="/contact">
        <SectionEyebrow>Contact</SectionEyebrow>
        <h1 className={styles['kbc-h1']}>
          Contact Kelly <em>to start therapy.</em>
        </h1>
        <p className={styles['kbc-body']}>
          Reach out in whatever way feels easiest. Kelly personally responds to
          all inquiries and will follow up about fit, open times, and next
          steps.
        </p>
        <div className={styles['kbc-photo-hero-actions']}>
          <RequestButton>Request an Appointment</RequestButton>
          <a href="#directions" className={styles['kbc-text-link']}>
            Get directions
          </a>
        </div>
      </PageHero>

      <section className={styles['kbc-ways']} aria-label="Ways to reach Kelly">
        <ul>
          {CONTACT_PHONE && CONTACT_PHONE_HREF ? (
            <li>
              <SoftIcon name="chat" />
              <h2>Call or text</h2>
              <a href={CONTACT_PHONE_HREF}>{CONTACT_PHONE}</a>
              <p>If you would rather talk it through.</p>
            </li>
          ) : null}
          <li>
            <SoftIcon name="mail" />
            <h2>Email</h2>
            <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
            <p>If you want time to find the words.</p>
          </li>
          <li>
            <SoftIcon name="pin" />
            <h2>Visit</h2>
            <a href="#directions">
              {OFFICE_ADDRESS_LINE_1}, {OFFICE_ADDRESS_LINE_2}
            </a>
            <p>In person Monday to Thursday, by appointment.</p>
          </li>
        </ul>
      </section>

      <section className={styles['kbc-directions']} id="directions">
        <div className={styles['kbc-page-inner']}>
          <div className={styles['kbc-directions-head']}>
            <div>
              <SectionEyebrow>Directions and Parking</SectionEyebrow>
              <h2 className={styles['kbc-h2']}>
                How to find <em>Kelly’s home office</em>
              </h2>
            </div>
            <p className={styles['kbc-body']}>
              It is a house at the very top of a long driveway, tucked into the
              trees. That makes it private, and a little easy to miss the first
              time.
            </p>
          </div>

          <div className={styles['kbc-directions-grid']}>
            <ol className={styles['kbc-directions-steps']}>
              <li>
                <h3>Start with the address</h3>
                <address>
                  {OFFICE_ADDRESS_LINE_1}
                  <br />
                  {OFFICE_ADDRESS_LINE_2}
                </address>
                <a
                  href={DIRECTIONS_URL}
                  target="_blank"
                  rel="noreferrer"
                  className={styles['kbc-text-link']}
                >
                  Open in Google Maps
                </a>
              </li>
              <li>
                <h3>Pass the stop sign and speed bump</h3>
                <p>
                  They are at Watch Point. Slow down once you are over the bump,
                  because your turn comes up quickly.
                </p>
              </li>
              <li>
                <h3>Turn left into the first driveway</h3>
                <p>
                  It is the first driveway after the speed bump. Look for the
                  pale concrete with stones along the edge.
                </p>
                <figure>
                  <Image
                    src={drivewayTurn}
                    alt="Arrows pointing left from the road onto a concrete driveway edged with stones"
                    placeholder="blur"
                    sizes="(max-width: 880px) 100vw, 560px"
                  />
                  <figcaption>Turn left here.</figcaption>
                </figure>
              </li>
              <li>
                <h3>Follow the long driveway to the top</h3>
                <p>
                  Keep going past the first house and around the bend. If it
                  feels like a long way, you are going the right way.
                </p>
              </li>
              <li>
                <h3>Park in the bottom driveway</h3>
                <p>
                  Kelly’s house is at the very top. When the driveway splits,
                  take the lower side and park there. Then send a text to say
                  you have arrived
                  {CONTACT_PHONE && CONTACT_PHONE_HREF ? (
                    <>
                      :{' '}
                      <a
                        href={CONTACT_PHONE_HREF.replace('tel:', 'sms:')}
                        className={styles['kbc-text-link']}
                      >
                        {CONTACT_PHONE}
                      </a>
                    </>
                  ) : null}
                  .
                </p>
              </li>
            </ol>
            <figure className={styles['kbc-directions-map']}>
              <DrivewayMap />
              <figcaption>
                A drawing to help you picture it. Not to scale.
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      <ExistingClients
        newClientAction={
          <RequestButton quiet>Request an Appointment</RequestButton>
        }
      />

      <section className={styles['kbc-story']} id="general-contact-form">
        <div className={styles['kbc-message']}>
          <div>
            <h2 className={styles['kbc-h2']}>
              Send a <em>short message</em>
            </h2>
            <p className={styles['kbc-body']}>
              Use this for general or billing questions. The office will follow
              up during business hours. Existing clients, please use the portal
              for anything private.
            </p>
            <p className={styles['kbc-body']}>
              Ready to begin therapy? Use the appointment request, so the office
              has what it needs to follow up.
            </p>
            <RequestButton>Request an Appointment</RequestButton>
          </div>
          <div>
            <MessageForm />
          </div>
        </div>
      </section>

      <section className={styles['kbc-warm-section']}>
        <div
          className={`${styles['kbc-page-inner']} ${styles['kbc-home-faq']}`}
        >
          <div className={styles['kbc-home-faq-header']}>
            <h2 className={styles['kbc-page-h2']}>
              Questions about <em>contacting Kelly</em>
            </h2>
            <p className={styles['kbc-body']}>
              Kelly’s Fort Thomas therapy office serves clients through{' '}
              <Link
                href="/areas-served/northern-kentucky"
                className={styles['kbc-text-link']}
              >
                <span className={styles['kbc-nowrap']}>in-person</span> sessions
              </Link>
              ,{' '}
              <Link href="/online-therapy" className={styles['kbc-text-link']}>
                online therapy
              </Link>
              , or a{' '}
              <Link
                href="/resources/in-person-or-online-therapy"
                className={styles['kbc-text-link']}
              >
                mix of both
              </Link>
              .
            </p>
          </div>
          <div className={styles['kbc-faq-list']}>
            {contactFaq.map((faq) => (
              <details key={faq.question} className={styles['kbc-faq-item']}>
                <summary>{faq.question}</summary>
                <p>{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </PageShell>
  );
}
