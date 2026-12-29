import Image, { type StaticImageData } from 'next/image';
import Link from 'next/link';
import familyInMeadow from '../assets/images/family-in-meadow.jpg';
import fatherCarrying from '../assets/images/father-carrying-children.jpg';
import handsHeart from '../assets/images/hands-sharing-heart.jpg';
import openField from '../assets/images/person-in-field.jpg';
import yellowField from '../assets/images/woman-in-yellow-field.jpg';
import { SectionEyebrow } from '../components/Atoms';
import CtaBand from '../components/CtaBand';
import MeetStrip from '../components/MeetStrip';
import PageShell, { RequestButton } from '../components/PageShell';
import PhotoHero from '../components/PhotoHero';
import RichText from '../components/RichText';
import {
  breadcrumbSchema,
  faqSchema,
  servicesFaq,
  SITE_URL,
} from '../data/seo';
import type { Heading } from '../data/serviceDetails';
import styles from '../styles/Website.module.css';

type Service = {
  href: string;
  name: string;
  heading: Heading;
  paragraphs: string[];
  price: string;
  photo: StaticImageData;
  alt: string;
};

const SERVICES: Service[] = [
  {
    href: '/services/individual-therapy',
    name: 'Individual therapy',
    heading: { text: 'Individual therapy:', em: 'an hour that is yours' },
    paragraphs: [
      'You take care of a lot of people. This is the place where someone pays attention to you. Bring the worry that keeps you up, the grief that caught you off guard, or the feeling that you have been running on empty.',
      'People often come for [anxiety](/specialties/anxiety-therapy), [grief](/specialties/grief-counseling), [depression](/specialties/depression-therapy), [trauma](/specialties/trauma-therapy), or [a big life change](/specialties/life-transitions).',
    ],
    price: '$150 for 50 minutes. Insurance or self-pay.',
    photo: yellowField,
    alt: 'Woman in a cream sweater looking out over a field of yellow flowers',
  },
  {
    href: '/services/couples-therapy',
    name: 'Couples therapy',
    heading: { text: 'Couples therapy:', em: 'find your way back' },
    paragraphs: [
      'You keep having the same fight, or you have stopped talking about anything that matters. Kelly helps you both slow down, hear what is underneath, and try a kinder way through it. She does not take sides.',
      'Come in for constant conflict, distance, [broken trust](/specialties/rebuilding-trust), or [a strong start before the wedding](/specialties/premarital-counseling).',
    ],
    price: '$175 for 50 minutes. Self-pay.',
    photo: handsHeart,
    alt: 'One hand passing a paper heart to another',
  },
  {
    href: '/services/family-therapy',
    name: 'Family therapy',
    heading: { text: 'Family therapy:', em: 'a calmer home' },
    paragraphs: [
      'When every conversation turns into an argument, it helps to have someone steady in the room. Each person gets heard, no one gets blamed, and you practice talking in a way that does not end with a slammed door.',
      'It can help parents and teens, grown children, families in grief, and [blended families](/specialties/blended-families) finding their footing.',
    ],
    price: '$200 for 50 minutes, for the whole family. Self-pay.',
    photo: familyInMeadow,
    alt: 'Family of four standing together in a meadow at sunset',
  },
  {
    href: '/services/coparenting-therapy',
    name: 'Coparenting therapy or divorce support',
    heading: { text: 'Coparenting therapy:', em: 'one team for your child' },
    paragraphs: [
      'You are no longer together, and you will be raising a child together for years. These sessions keep the focus on your kids: calmer messages, smoother handoffs, and a few clear agreements you can both live with.',
      'Not ready for a session? Start with these [coparenting communication tips](/resources/coparenting-communication-tips).',
    ],
    price: '$225 for 50 minutes. Self-pay.',
    photo: fatherCarrying,
    alt: 'Father carrying two small children through a field of poppies as another runs ahead',
  },
];

const STARTING_POINTS = [
  {
    title: 'It is mostly about how I feel',
    body: 'Start with [individual therapy](/services/individual-therapy). You can always bring someone in later.',
  },
  {
    title: 'It is about the two of us',
    body: 'Start with [couples therapy](/services/couples-therapy). If your partner will not come yet, this guide can help you decide between [individual or couples therapy](/resources/individual-or-couples-therapy).',
  },
  {
    title: 'It is affecting everyone at home',
    body: 'Start with [family therapy](/services/family-therapy). Not everyone has to come to the first visit.',
  },
  {
    title: 'We are apart and still raising kids',
    body: 'Start with [coparenting therapy](/services/coparenting-therapy). Either parent can send the request.',
  },
];

export default function ServicesPage() {
  return (
    <PageShell>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([
            faqSchema(servicesFaq),
            breadcrumbSchema([
              { name: 'Home', url: SITE_URL },
              { name: 'Services', url: `${SITE_URL}/services` },
            ]),
          ]).replace(/</g, '\\u003c'),
        }}
      />

      <PhotoHero
        photo={openField}
        alt="Woman with open arms and her face to the sky in a field of pink flowers"
      >
        <SectionEyebrow>Therapy Services</SectionEyebrow>
        <h1 className={styles['kbc-h1']}>
          Therapy services for whatever <em>you are carrying.</em>
        </h1>
        <p className={styles['kbc-body']}>
          Kelly Baker Curry, LCSW, offers therapy services for adults, couples,
          families, and coparents. Meet at her quiet home office in Fort Thomas,
          Kentucky, or online from anywhere in Kentucky or Ohio.
        </p>
        <div className={styles['kbc-photo-hero-actions']}>
          <RequestButton>Request an Appointment</RequestButton>
          <a href="#where-to-start" className={styles['kbc-text-link']}>
            Not sure where to start?
          </a>
        </div>
      </PhotoHero>

      <section className={styles['kbc-page-section-wrap']}>
        <div className={styles['kbc-letter']}>
          <h2 className={styles['kbc-h2']}>
            Something brought you <em>to this page.</em>
          </h2>
          <p>
            Maybe it has been building for years. Maybe it was last night.
            Either way, you have probably been trying to handle it by yourself
            for a while.
          </p>
          <p>
            You do not have to choose the right service or find the right words
            before you reach out. Read what sounds familiar below, and the
            office can help you with the rest.
          </p>
        </div>
      </section>

      <div className={styles['kbc-service-rows']}>
        {SERVICES.map((service, index) => (
          <section
            key={service.href}
            id={service.href.split('/').pop()}
            className={styles['kbc-service-row']}
          >
            <div className={styles['kbc-service-row-photo']}>
              <Image
                src={service.photo}
                alt={service.alt}
                fill
                style={{ objectFit: 'cover' }}
                placeholder="blur"
                sizes="(max-width: 880px) 100vw, 50vw"
                priority={index === 0}
              />
            </div>
            <div className={styles['kbc-service-row-copy']}>
              <h2 className={styles['kbc-h2']}>
                {service.heading.text} <em>{service.heading.em}</em>
              </h2>
              {service.paragraphs.map((text) => (
                <p key={text}>
                  <RichText text={text} />
                </p>
              ))}
              <p className={styles['kbc-service-row-price']}>{service.price}</p>
              <Link href={service.href} className={styles['kbc-care-link']}>
                More about {service.name.toLowerCase()} →
              </Link>
            </div>
          </section>
        ))}
      </div>

      <section className={styles['kbc-warm-section']} id="where-to-start">
        <div className={styles['kbc-page-inner']}>
          <h2 className={styles['kbc-h2']}>
            Not sure which <em>fits?</em>
          </h2>
          <ul className={`${styles['kbc-lines']} ${styles['kbc-lines-wide']}`}>
            {STARTING_POINTS.map((point) => (
              <li key={point.title}>
                <h3>{point.title}</h3>
                <p>
                  <RichText text={point.body} />
                </p>
              </li>
            ))}
          </ul>
          <div className={styles['kbc-letter-actions']}>
            <RequestButton>Request an Appointment</RequestButton>
            <Link href="/contact" className={styles['kbc-text-link']}>
              Ask a question first
            </Link>
          </div>
        </div>
      </section>

      <MeetStrip />

      <section className={styles['kbc-page-section-wrap']}>
        <div className={styles['kbc-page-inner']}>
          <h2 className={styles['kbc-page-h2']}>
            Questions about our <em>therapy services</em>
          </h2>
          <div className={styles['kbc-faq-list']}>
            {servicesFaq.map((faq) => (
              <details key={faq.question} className={styles['kbc-faq-item']}>
                <summary>{faq.question}</summary>
                <p>{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        title="You can start with one sentence."
        body="Tell the office a little about what is going on. You will hear back about fit, open times, and what happens next."
      >
        <RequestButton>Request an Appointment</RequestButton>
        <Link href="/fees-insurance" className={styles['kbc-link-quiet']}>
          See fees and insurance
        </Link>
      </CtaBand>
    </PageShell>
  );
}
