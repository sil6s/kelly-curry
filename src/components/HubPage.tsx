import Image from 'next/image';
import openArms from '../assets/images/open-arms-field.jpg';
import type { LinkCard } from '../data/content';
import { breadcrumbSchema, SITE_URL } from '../data/seo';
import styles from '../styles/Website.module.css';
import { SectionEyebrow } from './Atoms';
import CardGrid from './CardGrid';
import { Breadcrumbs, PageCta } from './ContentPageView';
import MeetStrip from './MeetStrip';
import PageHero from './PageHero';
import JsonLd from './JsonLd';
import PageShell, { RequestButton } from './PageShell';

export default function HubPage({
  path,
  name,
  h1,
  lead,
  groups,
}: {
  path: string;
  name: string;
  h1: string;
  lead: string;
  groups: Array<{ heading: string; intro: string; cards: LinkCard[] }>;
}) {
  return (
    <PageShell>
      <JsonLd
        data={[
          {
            '@context': 'https://schema.org',
            '@type': 'CollectionPage',
            name: h1,
            url: `${SITE_URL}${path}`,
          },
          breadcrumbSchema([
            { name: 'Home', url: SITE_URL },
            { name, url: `${SITE_URL}${path}` },
          ]),
        ]}
      />
      <PageHero path={path}>
        <Breadcrumbs items={[{ name, path }]} />
        <SectionEyebrow>{name}</SectionEyebrow>
        <h1 className={`${styles['kbc-h1']} ${styles['kbc-content-h1']}`}>
          {h1}
        </h1>
        <p className={`${styles['kbc-body']} ${styles['kbc-content-lead']}`}>
          {lead}
        </p>
        <div className={styles['kbc-hero-actions']}>
          <RequestButton>Request an Appointment</RequestButton>
        </div>
      </PageHero>
      {groups.map((group, index) => (
        <section
          key={group.heading}
          className={
            styles[
              index % 2
                ? 'kbc-page-section-wrap-linen'
                : 'kbc-page-section-wrap'
            ]
          }
        >
          <div className={styles['kbc-page-inner']}>
            <h2 className={styles['kbc-page-h2']}>{group.heading}</h2>
            <p className={styles['kbc-body']}>{group.intro}</p>
            <CardGrid cards={group.cards} />
          </div>
        </section>
      ))}
      {path === '/specialties' ? (
        <section className={styles['kbc-page-section-wrap']}>
          <div className={styles['kbc-page-inner']}>
            <Image
              src={openArms}
              alt="Person in a sun hat with arms raised in a golden field"
              className={styles['kbc-photo-band']}
              placeholder="blur"
              sizes="(max-width: 1180px) 100vw, 1180px"
            />
          </div>
        </section>
      ) : null}
      <MeetStrip />
      <PageCta />
    </PageShell>
  );
}
