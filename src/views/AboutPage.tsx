'use client';

import { useState } from 'react';
import Image from 'next/image';
import headshot from '../assets/images/kelly-in-office.jpg';
import Footer from '../components/Footer';
import Header from '../components/Header';
import HomeOffice from '../components/HomeOffice';
import KellyBio from '../components/KellyBio';
import ConsultationModal from '../components/ConsultationModal';
import { SectionEyebrow } from '../components/Atoms';
import Credentials from '../components/Credentials';
import CtaBand from '../components/CtaBand';
import { SprigArt } from '../components/Illustrations';
import SoftIcon from '../components/SoftIcon';
import CardGrid from '../components/CardGrid';
import styles from '../styles/Website.module.css';

const APPROACH_CARDS = [
  {
    icon: 'people',
    title: 'Collaborative',
    body: 'Therapy is a shared process. Kelly works with you to understand what matters, what feels stuck, and what kind of support would actually help.',
  },
  {
    icon: 'compass',
    title: 'Practical',
    body: 'Sessions can include concrete tools for communication, emotional regulation, and decision-making alongside deeper reflection.',
  },
  {
    icon: 'heart',
    title: 'Thoughtful',
    body: 'The work moves with care. Kelly pays attention to patterns, context, and timing so change feels honest rather than forced.',
  },
] as const;

const HERE_BECAUSE = [
  'You feel anxious, overwhelmed, or stuck in your own thoughts.',
  'You are grieving a loss or adjusting to a major life change.',
  'You and your partner keep having the same conversation without resolution.',
  'Your family is navigating conflict, transition, or disconnection.',
  'You want therapy that is honest, grounded, and practical.',
  'You are looking for a therapist in Fort Thomas KY who is licensed in Kentucky and Ohio.',
];

const FOCUS_AREAS = [
  'Anxiety, depression, trauma, and grief',
  'Couples therapy and communication repair',
  'Family conflict, transitions, and reconnection',
  'Relationship stress and trust-building',
  'Therapy for people who appreciate honesty and directness',
];

const SUPPORT_AREAS = [
  {
    title: 'Individual Therapy',
    body: 'Support for anxiety, grief, trauma, depression, self-understanding, and life transitions.',
    href: '/services/individual-therapy',
  },
  {
    title: 'Couples Therapy',
    body: 'A space to work through communication patterns, trust, conflict, disconnection, and repair.',
    href: '/services/couples-therapy',
  },
  {
    title: 'Family Therapy',
    body: 'Support for families navigating conflict, transition, parenting stress, or relationship strain.',
    href: '/services/family-therapy',
  },
  {
    title: 'Co-parenting Therapy',
    body: 'Focused support for co-parents who need clearer communication, boundaries, and steadier shared decisions.',
    href: '/services/coparenting-therapy',
  },
];

export default function AboutPage() {
  const [isConsultationOpen, setIsConsultationOpen] = useState(false);

  return (
    <>
      <Header onRequestConsultation={() => setIsConsultationOpen(true)} />
      <main className={styles['kbc-page']}>
        <section
          className={`${styles['kbc-page-hero']} ${styles['kbc-about-hero-clean']}`}
        >
          <div className={styles['kbc-about-hero-inner']}>
            <div className={styles['kbc-about-hero-text']}>
              <SectionEyebrow>About Kelly</SectionEyebrow>
              <h1 className={styles['kbc-h1']} style={{ maxWidth: '18ch' }}>
                Kelly Baker Curry, <em>MSW, MEd, LCSW</em>
              </h1>
              <p className={styles['kbc-body']}>
                Kelly Baker Curry is a therapist in Fort Thomas, Kentucky, for
                individuals, couples, families, and co-parents who want a calm,
                honest place to work through anxiety, grief, relationship
                stress, trauma, and life transitions.
              </p>
              <div className={styles['kbc-hero-actions']}>
                <button
                  type="button"
                  className={styles['kbc-pill']}
                  onClick={() => setIsConsultationOpen(true)}
                >
                  Schedule a Consultation
                </button>
                <a href="/services" className={styles['kbc-link-quiet']}>
                  Explore Services
                </a>
              </div>
            </div>
            <div className={styles['kbc-about-hero-portrait']}>
              <div className={styles['kbc-arch-wrap']}>
                <div className={styles['kbc-arch']}>
                  <Image
                    src={headshot}
                    alt="Kelly Baker Curry, LCSW, therapist serving clients in Kentucky and Ohio"
                    className={styles['kbc-about-hero-avatar-img']}
                    placeholder="blur"
                    sizes="300px"
                    priority
                  />
                </div>
                <SprigArt className={styles['kbc-arch-sprig']} />
              </div>
              <p className={styles['kbc-about-hero-quote']}>
                &ldquo;My goal is to help you feel understood, not
                judged.&rdquo;
              </p>
            </div>
          </div>
        </section>

        <KellyBio />

        <section className={styles['kbc-page-section-wrap-linen']}>
          <div className={styles['kbc-page-split-section']}>
            <div>
              <SectionEyebrow>In Session</SectionEyebrow>
              <h2 className={styles['kbc-page-h2']}>
                A calm, honest place to do real work.
              </h2>
            </div>
            <div className={styles['kbc-page-copy-stack']}>
              <p className={styles['kbc-body']}>
                Kelly&rsquo;s approach is grounded in honesty, curiosity, and
                deep respect for the complexity of people&rsquo;s lives.
                Sessions are conversational, direct when helpful, and focused on
                what is actually happening in your relationships, patterns, and
                day-to-day life.
              </p>
              <p className={styles['kbc-body']}>
                Direct does not mean harsh. It means Kelly will help name what
                may be difficult to see alone, slow down repeated patterns, and
                keep the work connected to your real life instead of staying
                vague or overly clinical.
              </p>
              <p className={styles['kbc-body']}>
                Her practice is intentionally small. Every client works directly
                with Kelly — there is no hand-off, no rotating staff. That
                consistency matters to her, and it tends to matter to the people
                she works with too.
              </p>
              <div className={styles['kbc-inline-links']}>
                <a href="/approach" className={styles['kbc-link-quiet']}>
                  Read about Kelly&apos;s approach
                </a>
                <a
                  href="/patient-resources"
                  className={styles['kbc-link-quiet']}
                >
                  Review patient resources
                </a>
              </div>
            </div>
          </div>
        </section>

        <section className={styles['kbc-page-section-wrap']}>
          <div className={styles['kbc-page-section']}>
            <SectionEyebrow>Emotional Fit</SectionEyebrow>
            <h2 className={styles['kbc-page-h2']}>
              You may be here because...
            </h2>
            <div className={styles['kbc-soft-check-grid']}>
              {HERE_BECAUSE.map((item) => (
                <div key={item} className={styles['kbc-soft-check-item']}>
                  <span aria-hidden="true" />
                  <p>{item}</p>
                </div>
              ))}
            </div>
            <div className={styles['kbc-quiet-cta-card']}>
              <p>
                Not sure where to start? A consultation can help you decide
                whether therapy with Kelly feels like the right fit.
              </p>
              <button
                type="button"
                className={styles['kbc-pill']}
                onClick={() => setIsConsultationOpen(true)}
              >
                Schedule a Consultation
              </button>
            </div>
          </div>
        </section>

        <section className={styles['kbc-page-section-wrap']}>
          <div className={styles['kbc-page-section']}>
            <SectionEyebrow>My Approach</SectionEyebrow>
            <h2 className={styles['kbc-page-h2']}>
              What it&rsquo;s like to work together.
            </h2>
            <p className={styles['kbc-body']}>
              Kelly&rsquo;s style is warm, direct, and attentive. The work is
              structured enough to feel grounded, while leaving room for the
              complexity of real life.
            </p>
            <div className={styles['kbc-about-approach-grid']}>
              {APPROACH_CARDS.map((card) => (
                <div key={card.title} className={styles['kbc-approach-card']}>
                  <SoftIcon name={card.icon} />
                  <h3 className={styles['kbc-approach-card-title']}>
                    {card.title}
                  </h3>
                  <div className={styles['kbc-approach-card-body']}>
                    {card.body}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className={styles['kbc-page-section-wrap-linen']}>
          <div className={styles['kbc-page-split-section']}>
            <div>
              <SectionEyebrow>Experience</SectionEyebrow>
              <h2 className={styles['kbc-page-h2']}>
                A background built in the field.
              </h2>
            </div>
            <div className={styles['kbc-page-copy-stack']}>
              <p className={styles['kbc-body']}>
                Before opening her private practice, Kelly worked in Mental
                Health Court, a setting that required careful attention to
                trauma, accountability, crisis, systemic stress, and the real
                conditions of people&rsquo;s lives.
              </p>
              <p className={styles['kbc-body']}>
                That work deepened her understanding of how meaningful change
                happens when people feel safe enough to be honest. It also
                shaped the grounded, practical way she works with anxiety,
                grief, trauma, relationship stress, and family conflict today.
              </p>
              <ul className={styles['kbc-service-card-list']}>
                {FOCUS_AREAS.map((area) => (
                  <li key={area}>{area}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className={styles['kbc-page-section-wrap']}>
          <div className={styles['kbc-page-section']}>
            <SectionEyebrow>Areas of Support</SectionEyebrow>
            <h2 className={styles['kbc-page-h2']}>
              Therapy with Kelly Baker Curry in Kentucky and Ohio.
            </h2>
            <p className={styles['kbc-body']}>
              You can meet in person, online, or do a mix of both. These pages
              explain how Kelly works with individuals, couples, families, and
              co-parents.
            </p>
            <CardGrid cards={SUPPORT_AREAS} />
          </div>
        </section>

        <HomeOffice />

        <section className={styles['kbc-page-section-wrap-linen']}>
          <div className={styles['kbc-page-section']}>
            <SectionEyebrow>Credentials</SectionEyebrow>
            <h2 className={styles['kbc-page-h2']}>Licensure &amp; Education</h2>

            <Credentials />
          </div>
        </section>

        <CtaBand
          title="Ready to take the first step?"
          body="You do not have to have everything figured out before reaching out. Kelly will follow up about fit, availability, and next steps."
        >
          <button
            type="button"
            className={styles['kbc-pill']}
            onClick={() => setIsConsultationOpen(true)}
          >
            Schedule a Consultation
          </button>
          <a href="/contact" className={styles['kbc-link-quiet']}>
            Contact Kelly
          </a>
        </CtaBand>
      </main>
      <Footer />
      <ConsultationModal
        isOpen={isConsultationOpen}
        onClose={() => setIsConsultationOpen(false)}
      />
    </>
  );
}
