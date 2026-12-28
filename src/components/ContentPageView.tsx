import Link from 'next/link';
import { linkCard, type LinkCard } from '../data/content';
import type { ContentPage } from '../data/content/types';
import { contentSchema } from '../data/seo';
import styles from '../styles/Website.module.css';
import { SectionEyebrow } from './Atoms';
import JsonLd from './JsonLd';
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
    eyebrow: 'Therapy Guides',
    crumb: { name: 'Therapy Guides', path: '/resources' },
  },
  area: { eyebrow: 'Areas Served' },
  online: { eyebrow: 'Virtual Sessions' },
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

export function CardGrid({ cards }: { cards: LinkCard[] }) {
  return (
    <div className={styles['kbc-support-card-grid']}>
      {cards.map((card) => (
        <Link
          key={card.href}
          href={card.href}
          className={styles['kbc-support-card']}
        >
          <h3>{card.title}</h3>
          <p>{card.body}</p>
          <span>Learn more</span>
        </Link>
      ))}
    </div>
  );
}

export function PageCta() {
  return (
    <div className={styles['kbc-page-cta-section']}>
      <SectionEyebrow>Get Started</SectionEyebrow>
      <h2 className={styles['kbc-h2']}>Ready to talk?</h2>
      <p className={styles['kbc-body']}>
        Tell the office a little about what you are looking for. You will hear
        back about fit, availability, and next steps.
      </p>
      <div className={styles['kbc-page-cta-actions']}>
        <RequestButton>Request an Appointment</RequestButton>
        <Link
          href="/contact"
          className={styles['kbc-link-quiet']}
          style={{ color: 'rgba(245,240,232,0.78)' }}
        >
          Ask a General Question
        </Link>
      </div>
    </div>
  );
}

export default function ContentPageView({ page }: { page: ContentPage }) {
  const parent = PARENTS[page.kind];
  const crumbs = [
    ...(parent.crumb ? [parent.crumb] : []),
    { name: page.name, path: page.path },
  ];

  return (
    <PageShell service={page.service}>
      <JsonLd data={contentSchema(page, crumbs)} />

      <section className={styles['kbc-page-hero']}>
        <div className={styles['kbc-page-inner']}>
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
        </div>
      </section>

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
          <div className={styles['kbc-content-body']}>
            {page.sections.map((section) => (
              <div key={section.heading}>
                <h2>{section.heading}</h2>
                {section.paragraphs.map((text) => (
                  <p key={text}>{text}</p>
                ))}
                {section.bullets ? (
                  <ul>
                    {section.bullets.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                ) : null}
              </div>
            ))}
          </div>
        </div>
      </section>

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
