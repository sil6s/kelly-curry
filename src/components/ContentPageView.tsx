import Image from 'next/image';
import Link from 'next/link';
import holdingHands from '../assets/images/holding-hands.jpg';
import { linkCard } from '../data/content';
import type { ContentPage } from '../data/content/types';
import { INSURANCE_PLANS } from '../data/insurance';
import { contentSchema } from '../data/seo';
import styles from '../styles/Website.module.css';
import { SectionEyebrow } from './Atoms';
import CardGrid from './CardGrid';
import CtaBand from './CtaBand';
import FlexibleSessions from './FlexibleSessions';
import { InsuranceLogo } from './InsuranceLogos';
import JsonLd from './JsonLd';
import MeetStrip from './MeetStrip';
import PageHero from './PageHero';
import HomeOffice from './HomeOffice';
import RichText from './RichText';
import PageShell, { RequestButton } from './PageShell';

const PARENTS: Record<
  ContentPage['kind'],
  { eyebrow: string; crumb?: { name: string; path: string } }
> = {
  specialty: {
    eyebrow: 'Specialties',
    crumb: { name: 'Specialties', path: '/specialties' },
  },
  approach: {
    eyebrow: 'Approach',
    crumb: { name: 'Approach', path: '/approach' },
  },
  article: {
    eyebrow: 'Therapy Blog',
    crumb: { name: 'Therapy Blog', path: '/resources' },
  },
  area: {
    eyebrow: 'Areas Served',
    crumb: { name: 'Areas Served', path: '/areas-served' },
  },
  online: { eyebrow: 'Virtual Sessions' },
  insurance: {
    eyebrow: 'Accepted Insurance',
    crumb: { name: 'Fees & Insurance', path: '/fees-insurance' },
  },
};

export function Breadcrumbs({
  items,
}: {
  items: Array<{ name: string; path: string }>;
}) {
  return (
    <nav aria-label="Breadcrumb" className={styles['kbc-breadcrumbs']}>
      <ol>
        <li>
          <Link href="/">Home</Link>
        </li>
        {items.map((item, index) => (
          <li key={item.path}>
            {index === items.length - 1 ? (
              <span aria-current="page">{item.name}</span>
            ) : (
              <Link href={item.path}>{item.name}</Link>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

export function PageCta() {
  return (
    <CtaBand
      title="Ready to talk?"
      body="Tell the office a little about what you are looking for. You will hear back about fit, availability, and next steps."
    >
      <RequestButton>Request an Appointment</RequestButton>
      <Link href="/contact" className={styles['kbc-link-quiet']}>
        Ask a General Question
      </Link>
    </CtaBand>
  );
}

export default function ContentPageView({ page }: { page: ContentPage }) {
  const parent = PARENTS[page.kind];
  const plan = INSURANCE_PLANS.find((item) => item.value === page.plan);
  const crumbs = [
    ...(parent.crumb ? [parent.crumb] : []),
    { name: page.name, path: page.path },
  ];

  return (
    <PageShell>
      <JsonLd data={contentSchema(page, crumbs)} />

      <PageHero
        path={page.path}
        art={
          page.path === '/specialties/premarital-counseling' ? (
            <div className={styles['kbc-arch']}>
              <Image
                src={holdingHands}
                alt="An engaged couple holding hands beside a tree"
                fill
                style={{ objectFit: 'cover', objectPosition: '45% center' }}
                placeholder="blur"
                sizes="(max-width: 880px) 240px, 340px"
                priority
              />
            </div>
          ) : plan ? (
            <div className={styles['kbc-plan-tile']}>
              <InsuranceLogo plan={plan} />
            </div>
          ) : undefined
        }
      >
        <Breadcrumbs items={crumbs} />
        <SectionEyebrow>{parent.eyebrow}</SectionEyebrow>
        <h1 className={`${styles['kbc-h1']} ${styles['kbc-content-h1']}`}>
          {page.h1}
        </h1>
        <p className={`${styles['kbc-body']} ${styles['kbc-content-lead']}`}>
          {page.lead}
        </p>
        <div className={styles['kbc-hero-actions']}>
          <RequestButton>Request an Appointment</RequestButton>
          <Link href="/fees-insurance" className={styles['kbc-link-quiet']}>
            Fees &amp; Insurance
          </Link>
        </div>
      </PageHero>

      {page.checklist ? (
        <section className={styles['kbc-page-section-wrap-linen']}>
          <div className={styles['kbc-page-inner']}>
            <h2 className={styles['kbc-page-h2']}>{page.checklist.title}</h2>
            <div className={styles['kbc-soft-check-grid']}>
              {page.checklist.items.map((item) => (
                <div key={item} className={styles['kbc-soft-check-item']}>
                  <span aria-hidden="true" />
                  <p>{item}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <section className={styles['kbc-page-section-wrap']}>
        <div className={styles['kbc-page-inner']}>
          <div className={styles['kbc-story']}>
            {page.sections.map((section) => (
              <div key={section.heading} className={styles['kbc-story-row']}>
                <h2>{section.heading}</h2>
                <div>
                  {section.paragraphs.map((text) => (
                    <p key={text}>
                      <RichText text={text} />
                    </p>
                  ))}
                  {section.bullets ? (
                    <ul>
                      {section.bullets.map((item) => (
                        <li key={item}>
                          <RichText text={item} />
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </div>
              </div>
            ))}
            {page.kind === 'specialty' || page.kind === 'approach' ? (
              <div className={styles['kbc-story-row']}>
                <h2>Where sessions happen</h2>
                <div>
                  <p>
                    <RichText text="You can meet with Kelly at her home office in Fort Thomas, which is close for people across [Northern Kentucky](/areas-served/northern-kentucky) and [Greater Cincinnati](/areas-served/cincinnati-ohio), or through [online therapy](/online-therapy) if you are in Kentucky or Ohio. Rates and accepted plans are on the [fees and insurance page](/fees-insurance)." />
                  </p>
                </div>
              </div>
            ) : null}
          </div>
        </div>
      </section>

      {page.kind === 'online' ||
      page.kind === 'area' ||
      page.kind === 'insurance' ? (
        <FlexibleSessions linen />
      ) : null}

      {page.kind === 'area' ? <HomeOffice /> : <MeetStrip />}

      <section className={styles['kbc-page-section-wrap-linen']}>
        <div className={styles['kbc-page-inner']}>
          <SectionEyebrow>FAQs</SectionEyebrow>
          <h2 className={styles['kbc-page-h2']}>Common questions</h2>
          <div className={styles['kbc-faq-list']}>
            {page.faq.map((item) => (
              <details className={styles['kbc-faq-item']} key={item.question}>
                <summary>{item.question}</summary>
                <p>{item.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className={styles['kbc-page-section-wrap']}>
        <div className={styles['kbc-page-inner']}>
          <SectionEyebrow>Keep Reading</SectionEyebrow>
          <h2 className={styles['kbc-page-h2']}>Related pages</h2>
          <CardGrid cards={page.related.map(linkCard)} />
          <div className={styles['kbc-content-note']}>
            {page.sources.length > 0 ? (
              <>
                <h2>Sources and further reading</h2>
                <ul>
                  {page.sources.map((source) => (
                    <li key={source.href}>
                      <a href={source.href} target="_blank" rel="noreferrer">
                        {source.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </>
            ) : null}
            {plan ? (
              <p>
                This practice is independent and is not run by or affiliated
                with {plan.name}. Names and logos belong to their owners.
                Coverage is decided by your plan, so confirm it before your
                first session.
              </p>
            ) : null}
            <p>
              This page is general information, not a diagnosis or a substitute
              for care. In a crisis, call or text 988, call 911, or go to the
              nearest emergency room.
            </p>
          </div>
        </div>
      </section>

      <PageCta />
    </PageShell>
  );
}
