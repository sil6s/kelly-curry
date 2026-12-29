import Image, { type StaticImageData } from 'next/image';
import Link from 'next/link';
import coupleHealing from '../assets/images/couple-healing.jpg';
import familyInMeadow from '../assets/images/family-in-meadow.jpg';
import familySunset from '../assets/images/family-sunset.jpg';
import fatherCarrying from '../assets/images/father-carrying-children.jpg';
import handsHeart from '../assets/images/hands-sharing-heart.jpg';
import hillside from '../assets/images/sitting-on-hillside.jpg';
import holdingHands from '../assets/images/holding-hands.jpg';
import openArms from '../assets/images/open-arms-field.jpg';
import sessionPhoto from '../assets/images/therapy-stock.jpg';
import yellowField from '../assets/images/woman-in-yellow-field.jpg';
import type { LinkCard } from '../data/content';
import { PHONE, PHONE_HREF } from '../data/practice';
import {
  getServiceDetail,
  type Heading,
  type ServiceDetail,
  type ServiceSlug,
} from '../data/serviceDetails';
import { SectionEyebrow } from './Atoms';
import CtaBand from './CtaBand';
import { GardenArt, GrowthArt, type GardenScene } from './Illustrations';
import InsuranceLogos from './InsuranceLogos';
import MeetStrip from './MeetStrip';
import PageShell, { RequestButton } from './PageShell';
import PhotoHero from './PhotoHero';
import RichText from './RichText';
import SoftIcon, { type SoftIconName } from './SoftIcon';
import { KentuckyArt, StoryIcon, type StoryIconName } from './StoryArt';
import styles from '../styles/Website.module.css';

type Photo = { src: StaticImageData; alt: string; position?: string };

type Look = {
  hero: Photo;
  side: Photo;
  work: Photo;
  scene: GardenScene;
  /** One for each reason, in order. */
  icons: SoftIconName[];
};

const LOOKS: Record<ServiceSlug, Look> = {
  'individual-therapy': {
    hero: {
      src: yellowField,
      alt: 'Woman in a cream sweater looking out over a field of yellow flowers',
    },
    side: {
      src: hillside,
      alt: 'Person sitting on a grassy hill, watching the sun rise over misty hills',
    },
    work: {
      src: openArms,
      alt: 'Woman in a sun hat with her arms raised in a golden field',
    },
    scene: 'individual',
    icons: ['compass', 'heart', 'sun', 'clock', 'leaf'],
  },
  'couples-therapy': {
    hero: { src: holdingHands, alt: 'Couple holding hands beside a tree' },
    side: {
      src: handsHeart,
      alt: 'One hand passing a paper heart to another',
    },
    work: {
      src: coupleHealing,
      alt: 'Couple laughing and leaning into each other beside a lake',
    },
    scene: 'couple',
    icons: ['chat', 'home', 'key', 'heart', 'compass'],
  },
  'family-therapy': {
    hero: {
      src: familyInMeadow,
      alt: 'Family of four standing together in a meadow at sunset',
    },
    side: {
      src: familySunset,
      alt: 'A child pointing toward the sunset beside two family members',
      position: '72% center',
    },
    work: {
      src: fatherCarrying,
      alt: 'Father carrying two small children through a field of poppies',
      position: '24% center',
    },
    scene: 'family',
    icons: ['chat', 'sun', 'home', 'heart', 'people'],
  },
  'coparenting-therapy': {
    hero: {
      src: fatherCarrying,
      alt: 'Father carrying two small children through a field of poppies as another runs ahead',
      position: '10% center',
    },
    side: {
      src: sessionPhoto,
      alt: 'Two people sitting together in conversation',
      position: '70% center',
    },
    work: {
      src: handsHeart,
      alt: 'One hand passing a paper heart to another',
      position: '45% center',
    },
    scene: 'coparents',
    icons: ['mail', 'heart', 'home', 'leaf', 'people'],
  },
};

function schemaFor(service: ServiceDetail) {
  const url = `https://kbc-therapy.com/services/${service.slug}`;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Home',
            item: 'https://kbc-therapy.com/',
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Services',
            item: 'https://kbc-therapy.com/services',
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: service.officialName,
            item: url,
          },
        ],
      },
      {
        '@type': 'Service',
        name: `${service.officialName} with Kelly Baker Curry, LCSW`,
        url,
        provider: {
          '@id': 'https://kbc-therapy.com/#business',
        },
        areaServed: [
          'Fort Thomas, KY',
          'Northern Kentucky',
          'Kentucky',
          'Ohio',
        ],
        serviceType: service.officialName,
        description: service.metaDescription,
        offers: {
          '@type': 'Offer',
          price: service.rate.replace('$', ''),
          priceCurrency: 'USD',
          description: `${service.payment}. ${service.rate} ${service.rateNote}.`,
        },
      },
      {
        '@type': 'FAQPage',
        mainEntity: service.faq.map((item) => ({
          '@type': 'Question',
          name: item.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: item.answer,
          },
        })),
      },
    ],
  };
}

function H2({ heading }: { heading: Heading }) {
  return (
    <h2 className={styles['kbc-h2']}>
      {heading.text} <em>{heading.em}</em>
    </h2>
  );
}

function Paragraphs({ items }: { items: string[] }) {
  return (
    <>
      {items.map((text) => (
        <p key={text}>
          <RichText text={text} />
        </p>
      ))}
    </>
  );
}

export default function ServiceDetailPage({
  slug,
  readNext,
}: {
  slug: string;
  readNext: LinkCard[];
}) {
  const service = getServiceDetail(slug);
  if (!service) return null;

  const { hero, side, work, scene, icons } = LOOKS[service.slug];
  const isIndividual = service.slug === 'individual-therapy';
  const name = service.title.toLowerCase();
  const facts: Array<{ icon: StoryIconName; title: string; body: string }> = [
    {
      icon: 'counsel',
      title: `${service.rate} a session`,
      body: '50 minutes, never rushed',
    },
    {
      icon: 'door',
      title: 'In person or online',
      body: 'Or a mix of both',
    },
    isIndividual
      ? {
          icon: 'community',
          title: 'Insurance accepted',
          body: 'Or self-pay if you prefer',
        }
      : {
          icon: 'community',
          title: 'Self-pay',
          body: 'No diagnosis needed',
        },
    {
      icon: 'family',
      title: 'Always with Kelly',
      body: 'No hand-offs, no rotating staff',
    },
  ];

  return (
    <PageShell>
      <div className={styles['kbc-service']}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(schemaFor(service)).replace(/</g, '\\u003c'),
          }}
        />

        <PhotoHero photo={hero.src} alt={hero.alt} position={hero.position}>
          <SectionEyebrow>{service.officialName}</SectionEyebrow>
          <h1 className={styles['kbc-h1']}>
            {service.heading.text} <em>{service.heading.em}</em>
          </h1>
          <p className={styles['kbc-body']}>{service.lede}</p>
          <div className={styles['kbc-photo-hero-actions']}>
            <RequestButton>Request an Appointment</RequestButton>
            {PHONE_HREF ? (
              <a href={PHONE_HREF} className={styles['kbc-text-link']}>
                or call {PHONE}
              </a>
            ) : null}
          </div>
        </PhotoHero>

        <section className={styles['kbc-story']}>
          <ul className={styles['kbc-story-facts']}>
            {facts.map((fact) => (
              <li key={fact.title}>
                <StoryIcon name={fact.icon} />
                <div>
                  <strong>{fact.title}</strong>
                  <span>{fact.body}</span>
                </div>
              </li>
            ))}
          </ul>
          <div
            className={`${styles['kbc-chapter']} ${styles['kbc-chapter-flip']}`}
          >
            <div className={styles['kbc-chapter-art']}>
              <div className={styles['kbc-garden-arch']}>
                <GardenArt scene={scene} />
              </div>
            </div>
            <div className={styles['kbc-chapter-copy']}>
              <H2 heading={service.opening.heading} />
              <Paragraphs items={service.opening.paragraphs} />
            </div>
          </div>
        </section>

        <section className={styles['kbc-page-section-wrap']}>
          <div
            className={`${styles['kbc-page-inner']} ${styles['kbc-beside']}`}
          >
            <div className={styles['kbc-beside-photo']}>
              <Image
                src={side.src}
                alt={side.alt}
                fill
                style={{ objectFit: 'cover', objectPosition: side.position }}
                placeholder="blur"
                sizes="(max-width: 880px) 100vw, 440px"
              />
            </div>
            <div>
              <H2 heading={service.reasons.heading} />
              <ul
                className={`${styles['kbc-lines']} ${styles['kbc-lines-icons']}`}
              >
                {service.reasons.items.map((item, index) => (
                  <li key={item.title}>
                    <SoftIcon name={icons[index]} />
                    <div>
                      <h3>{item.title}</h3>
                      <p>
                        <RichText text={item.body} />
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className={styles['kbc-warm-section']}>
          <div className={styles['kbc-page-inner']}>
            <div className={styles['kbc-career-intro']}>
              <H2 heading={service.change.heading} />
            </div>
            <ol className={styles['kbc-growth']}>
              {service.change.items.map((item, index) => (
                <li key={item.title}>
                  <GrowthArt stage={index as 0 | 1 | 2 | 3} />
                  <h3>{item.title}</h3>
                  <p>{item.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className={styles['kbc-story']}>
          <div className={styles['kbc-chapter']}>
            <div className={styles['kbc-chapter-art']}>
              <div className={styles['kbc-story-portrait']}>
                <div>
                  <Image
                    src={work.src}
                    alt={work.alt}
                    fill
                    style={{
                      objectFit: 'cover',
                      objectPosition: work.position,
                    }}
                    placeholder="blur"
                    sizes="(max-width: 880px) 320px, 420px"
                  />
                </div>
              </div>
            </div>
            <div className={styles['kbc-chapter-copy']}>
              <H2 heading={service.work.heading} />
              <Paragraphs items={service.work.paragraphs} />
              <div className={styles['kbc-letter-actions']}>
                <RequestButton>Request an Appointment</RequestButton>
                <Link href="/approach" className={styles['kbc-text-link']}>
                  How Kelly works
                </Link>
              </div>
            </div>
          </div>
        </section>

        <section className={styles['kbc-story-quote']}>
          <blockquote>
            {service.quote.text} <em>{service.quote.em}</em>
          </blockquote>
          <p>Kelly Baker Curry</p>
        </section>

        <MeetStrip />

        <section className={styles['kbc-page-section-wrap']}>
          <div className={styles['kbc-page-inner']}>
            <div className={styles['kbc-career-intro']}>
              <H2 heading={service.fit.heading} />
            </div>
            <div className={styles['kbc-fit']}>
              <div>
                <h3>It may be a good fit if</h3>
                <ul>
                  {service.fit.yes.map((text) => (
                    <li key={text}>
                      <SoftIcon name="leaf" />
                      <p>{text}</p>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3>Something else may help more</h3>
                <ul>
                  {service.fit.instead.map((text) => (
                    <li key={text}>
                      <SoftIcon name="compass" />
                      <p>
                        <RichText text={text} />
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section className={styles['kbc-warm-section']}>
          <div className={styles['kbc-page-inner']}>
            <H2 heading={service.steps.heading} />
            <ol className={styles['kbc-first-steps']}>
              {service.steps.items.map((item) => (
                <li key={item.title}>
                  <h3>{item.title}</h3>
                  <p>
                    <RichText text={item.body} />
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className={styles['kbc-story']}>
          <div className={styles['kbc-chapter']}>
            <div className={styles['kbc-chapter-art']}>
              <KentuckyArt className={styles['kbc-story-art']} />
            </div>
            <div className={styles['kbc-chapter-copy']}>
              <h2 className={styles['kbc-h2']}>
                {service.title} in Fort Thomas <em>and online</em>
              </h2>
              <p>{service.local}</p>
              <p>
                Meet in person Monday to Thursday at Kelly’s quiet home office
                in{' '}
                <Link
                  href="/areas-served/northern-kentucky"
                  className={styles['kbc-text-link']}
                >
                  Fort Thomas, Kentucky
                </Link>
                , a short drive from{' '}
                <Link
                  href="/areas-served/campbell-county-ky"
                  className={styles['kbc-text-link']}
                >
                  Newport, Bellevue, and Cold Spring
                </Link>
                ,{' '}
                <Link
                  href="/areas-served/covington-fort-mitchell-ky"
                  className={styles['kbc-text-link']}
                >
                  Covington
                </Link>
                , and{' '}
                <Link
                  href="/areas-served/cincinnati-ohio"
                  className={styles['kbc-text-link']}
                >
                  Cincinnati
                </Link>
                . Or meet{' '}
                <Link
                  href="/online-therapy"
                  className={styles['kbc-text-link']}
                >
                  by video on Fridays
                </Link>{' '}
                from anywhere in Kentucky or Ohio.
              </p>
              <p>
                You can also{' '}
                <Link
                  href="/resources/in-person-or-online-therapy"
                  className={styles['kbc-text-link']}
                >
                  mix the two
                </Link>{' '}
                as your schedule changes and times allow.
              </p>
            </div>
          </div>
        </section>

        <section className={styles['kbc-warm-section']}>
          <div className={styles['kbc-page-inner']}>
            <div
              className={`${styles['kbc-career-intro']} ${styles['kbc-cost']}`}
            >
              <h2 className={styles['kbc-h2']}>
                What {name} <em>costs</em>
              </h2>
              <Paragraphs items={service.cost} />
            </div>
            {isIndividual ? (
              <div className={styles['kbc-cost-logos']}>
                <InsuranceLogos />
              </div>
            ) : null}
          </div>
        </section>

        <section className={styles['kbc-page-section-wrap']}>
          <div className={styles['kbc-page-inner']}>
            <h2 className={styles['kbc-page-h2']}>
              Questions about <em>{name}</em>
            </h2>
            <div className={styles['kbc-faq-list']}>
              {service.faq.map((item) => (
                <details className={styles['kbc-faq-item']} key={item.question}>
                  <summary>{item.question}</summary>
                  <p>{item.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className={styles['kbc-warm-section']}>
          <div className={styles['kbc-page-inner']}>
            <h2 className={styles['kbc-page-h2']}>
              Something to read <em>in the meantime</em>
            </h2>
            <ul
              className={`${styles['kbc-lines']} ${styles['kbc-lines-wide']}`}
            >
              {readNext.map((link) => (
                <li key={link.href}>
                  <h3>
                    <Link href={link.href}>{link.title}</Link>
                  </h3>
                  <p>{link.body}</p>
                </li>
              ))}
            </ul>
            <p className={styles['kbc-fine-print']}>
              From other organizations:{' '}
              {service.resources.map((resource, index) => (
                <span key={resource.href}>
                  {index > 0 ? '; ' : ''}
                  <a href={resource.href} target="_blank" rel="noreferrer">
                    {resource.label}
                  </a>
                </span>
              ))}
              . This page is general education, not a diagnosis or a substitute
              for care. In an emergency, call 911. For crisis support, call or
              text 988.
            </p>
          </div>
        </section>

        <CtaBand
          title="You can start with one sentence."
          body="Tell the office a little about what is going on. You will hear back about fit, open times, and what happens next."
        >
          <RequestButton>Request an Appointment</RequestButton>
          <Link href="/contact" className={styles['kbc-link-quiet']}>
            Ask a question first
          </Link>
        </CtaBand>
      </div>
    </PageShell>
  );
}
