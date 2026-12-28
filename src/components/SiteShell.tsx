import healingHero from '../assets/images/healing-hero.jpg';
import { breadcrumbSchema, faqSchema, homeFaq, SITE_URL } from '../data/seo';
import { PHONE, PHONE_HREF } from '../data/practice';
import styles from '../styles/Website.module.css';
import Approach from './Approach';
import { SectionEyebrow } from './Atoms';
import BlogPreview from './BlogPreview';
import Contact from './Contact';
import HelpWith from './HelpWith';
import HomeFees from './HomeFees';
import HomeOffice from './HomeOffice';
import MeetKelly from './MeetKelly';
import PageShell, { RequestButton } from './PageShell';
import PhotoHero from './PhotoHero';
import ProcessSteps from './ProcessSteps';
import Services from './Services';

/** Ordered by what a new visitor asks: can she help, who is she, how do I start. */
export default function SiteShell() {
  return (
    <PageShell>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([
            faqSchema(homeFaq),
            breadcrumbSchema([{ name: 'Home', url: SITE_URL }]),
          ]).replace(/</g, '\\u003c'),
        }}
      />
      <div className={styles['kbc-home']}>
        <PhotoHero
          photo={healingHero}
          alt="Woman with open arms in a sunlit field"
        >
          <SectionEyebrow>
            Individuals, Couples, Families &amp; Co-parents
          </SectionEyebrow>
          <h1 className={styles['kbc-h1']}>
            Therapy in Fort&nbsp;Thomas, Kentucky{' '}
            <span className={styles['kbc-hero-sub']}>
              A calm space to <em>heal</em> and grow.
            </span>
          </h1>
          <p className={styles['kbc-body']}>
            Kelly Baker Curry, LCSW, is a therapist in Fort Thomas who meets
            with clients in person, online across Kentucky and Ohio, or a mix of
            both.
          </p>
          <div className={styles['kbc-photo-hero-actions']}>
            <RequestButton>Request an Appointment</RequestButton>
            {PHONE_HREF ? (
              <a href={PHONE_HREF} className={styles['kbc-text-link']}>
                or call {PHONE}
              </a>
            ) : null}
          </div>
        </PhotoHero>
        <HelpWith />
        <Services />
        <MeetKelly />
        <Approach />
        <HomeOffice waysToMeet />
        <ProcessSteps />
        <HomeFees />
        <section className={styles['kbc-warm-section']} id="questions">
          <div
            className={`${styles['kbc-page-inner']} ${styles['kbc-home-faq']}`}
          >
            <div className={styles['kbc-home-faq-header']}>
              <h2 className={styles['kbc-page-h2']}>
                Questions about <em>beginning therapy</em>
              </h2>
            </div>
            <div className={styles['kbc-faq-list']}>
              {homeFaq.map((faq) => (
                <details key={faq.question} className={styles['kbc-faq-item']}>
                  <summary>{faq.question}</summary>
                  <p>{faq.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
        <Contact />
        <BlogPreview />
      </div>
    </PageShell>
  );
}
