import Image from 'next/image';
import Link from 'next/link';
import headshot from '../assets/images/kelly-in-office.jpg';
import inSession from '../assets/images/therapy-stock.jpg';
import openField from '../assets/images/person-in-field.jpg';
import { SectionEyebrow } from '../components/Atoms';
import Credentials from '../components/Credentials';
import CtaBand from '../components/CtaBand';
import KellyBio from '../components/KellyBio';
import PageShell, { RequestButton } from '../components/PageShell';
import PhotoHero from '../components/PhotoHero';
import RichText from '../components/RichText';
import Services from '../components/Services';
import SoftIcon from '../components/SoftIcon';
import styles from '../styles/Website.module.css';

const STYLE = [
  {
    icon: 'people',
    title: 'Collaborative',
    body: 'Therapy is a shared process. Kelly works with you to understand what matters, what feels stuck, and what would actually help.',
  },
  {
    icon: 'compass',
    title: 'Practical',
    body: 'Sessions can include real tools for communication, strong emotions, and decisions, alongside deeper reflection.',
  },
  {
    icon: 'heart',
    title: 'Direct, never harsh',
    body: 'Kelly helps name what is hard to see alone, with care for your timing, so change feels honest and not forced.',
  },
] as const;

const HERE_BECAUSE = [
  'You feel [anxious](/specialties/anxiety-therapy), overwhelmed, or stuck in your own thoughts.',
  'You are [grieving a loss](/specialties/grief-counseling) or adjusting to [a big life change](/specialties/life-transitions).',
  'You and your partner keep having [the same conversation](/services/couples-therapy) without getting anywhere.',
  'Your family is dealing with [conflict or distance](/services/family-therapy).',
  'You want a therapist in Fort Thomas, KY, who is honest, grounded, and practical.',
];

export default function AboutPage() {
  return (
    <PageShell>
      <div className={styles['kbc-about']}>
        <PhotoHero
          photo={headshot}
          alt="Kelly Baker Curry, LCSW, therapist serving clients in Kentucky and Ohio"
          position="50% 2%"
        >
          <SectionEyebrow>About Kelly</SectionEyebrow>
          <h1 className={styles['kbc-h1']}>
            Kelly Baker Curry, <em>MSW, MEd, LCSW</em>
          </h1>
          <p className={styles['kbc-body']}>
            Kelly Baker Curry is a therapist in Fort Thomas, Kentucky, for
            individuals, couples, families, and co-parents who want a calm,
            honest place to work through anxiety, grief, relationship stress,
            trauma, and life transitions.
          </p>
          <p className={styles['kbc-hero-quote']}>
            &ldquo;My goal is to help you feel understood, not judged.&rdquo;
          </p>
          <div className={styles['kbc-photo-hero-actions']}>
            <RequestButton>Request an Appointment</RequestButton>
            <Link href="/services" className={styles['kbc-text-link']}>
              Explore services
            </Link>
          </div>
        </PhotoHero>

        <KellyBio />

        <section className={styles['kbc-warm-section']} id="how-i-work">
          <div
            className={`${styles['kbc-page-inner']} ${styles['kbc-beside']}`}
          >
            <div className={styles['kbc-beside-photo']}>
              <Image
                src={inSession}
                alt="Two people sitting together in a therapy session, hands resting on a knee"
                fill
                style={{ objectFit: 'cover', objectPosition: '58% center' }}
                placeholder="blur"
                sizes="(max-width: 880px) 320px, 440px"
              />
            </div>
            <div className={styles['kbc-chapter-copy']}>
              <SectionEyebrow>In Session</SectionEyebrow>
              <h2 className={styles['kbc-h2']}>
                How <em>I work</em>
              </h2>
              <p>
                My approach to therapy is{' '}
                <strong>
                  collaborative, person-centered, and rooted in trust,
                  compassion, mutual respect,
                </strong>{' '}
                and a willingness to understand each person’s unique story.
                Whether you are navigating a difficult life transition,
                experiencing emotional challenges, working through relationship
                concerns, or seeking a deeper understanding of yourself, my goal
                is to create a welcoming space where you can explore, heal, and
                grow without judgment.
              </p>
              <ul
                className={`${styles['kbc-lines']} ${styles['kbc-lines-icons']}`}
              >
                {STYLE.map((item) => (
                  <li key={item.title}>
                    <SoftIcon name={item.icon} />
                    <div>
                      <h3>{item.title}</h3>
                      <p>{item.body}</p>
                    </div>
                  </li>
                ))}
              </ul>
              <Link href="/approach" className={styles['kbc-text-link']}>
                Read more about Kelly’s approach
              </Link>
            </div>
          </div>
        </section>

        <section className={styles['kbc-story']}>
          <div
            className={`${styles['kbc-chapter']} ${styles['kbc-chapter-flip']}`}
          >
            <div className={styles['kbc-chapter-art']}>
              <div className={styles['kbc-story-portrait']}>
                <div>
                  <Image
                    src={openField}
                    alt="Woman standing with open arms in a field of pink flowers"
                    fill
                    style={{ objectFit: 'cover', objectPosition: '44% center' }}
                    placeholder="blur"
                    sizes="(max-width: 880px) 320px, 420px"
                  />
                </div>
              </div>
            </div>
            <div className={styles['kbc-chapter-copy']}>
              <h2 className={styles['kbc-h2']}>
                You may be here <em>because...</em>
              </h2>
              <ul
                className={`${styles['kbc-lines']} ${styles['kbc-lines-icons']} ${styles['kbc-lines-short']}`}
              >
                {HERE_BECAUSE.map((item) => (
                  <li key={item}>
                    <SoftIcon name="leaf" />
                    <p>
                      <RichText text={item} />
                    </p>
                  </li>
                ))}
              </ul>
              <RequestButton>Request an Appointment</RequestButton>
            </div>
          </div>
        </section>

        <Services />

        <section className={styles['kbc-story']} id="credentials">
          <div className={styles['kbc-page-inner']}>
            <SectionEyebrow>Credentials</SectionEyebrow>
            <h2 className={styles['kbc-page-h2']}>
              Kelly Baker Curry’s licenses and education
            </h2>
            <Credentials />
          </div>
        </section>

        <CtaBand
          title="I look forward to supporting you as you write the next chapter of yours."
          body="Owning a practice in the community I have called home for so much of my life is both a privilege and a deeply personal commitment. I am proud to serve the Northern Kentucky and Greater Cincinnati communities that have been such an important part of my own story."
        >
          <RequestButton>Request an Appointment</RequestButton>
          <Link href="/contact" className={styles['kbc-link-quiet']}>
            Contact Kelly
          </Link>
        </CtaBand>
      </div>
    </PageShell>
  );
}
