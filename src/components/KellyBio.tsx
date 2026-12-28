import Image from 'next/image';
import type { ReactNode } from 'react';
import portrait from '../assets/images/kelly-baker-curry-headshot.jpg';
import { SectionEyebrow } from './Atoms';
import HomeOffice from './HomeOffice';
import { SprigArt } from './Illustrations';
import {
  BooksArt,
  KentuckyArt,
  KidsArt,
  RootsArt,
  StoryIcon,
  type StoryIconName,
} from './StoryArt';
import styles from '../styles/Website.module.css';

const FACTS: Array<{ icon: StoryIconName; title: string; body: string }> = [
  {
    icon: 'kentucky',
    title: 'Fort Thomas local',
    body: 'Home for more than two decades',
  },
  {
    icon: 'family',
    title: 'Mom of three',
    body: 'Seth, Sam, and Silas',
  },
  {
    icon: 'cap',
    title: 'NKU, three times',
    body: 'And a first-generation graduate',
  },
  {
    icon: 'apple',
    title: 'Former teacher',
    body: 'She started in special education',
  },
];

const CAREER: Array<{ icon: StoryIconName; title: string; body: string }> = [
  {
    icon: 'apple',
    title: 'Special education',
    body: 'Where she learned to meet each person where they are.',
  },
  {
    icon: 'counsel',
    title: 'School counseling',
    body: 'Supporting students through the school years.',
  },
  {
    icon: 'scales',
    title: 'Mental health court',
    body: 'Trauma, crisis, and accountability in real life.',
  },
  {
    icon: 'community',
    title: 'Community mental health',
    body: 'Care based in the community, then outpatient therapy.',
  },
  {
    icon: 'door',
    title: 'Her own practice',
    body: 'A home office in Fort Thomas, at an unhurried pace.',
  },
];

function Chapter({
  art,
  flip,
  children,
}: {
  art: ReactNode;
  flip?: boolean;
  children: ReactNode;
}) {
  return (
    <div
      className={`${styles['kbc-chapter']} ${flip ? styles['kbc-chapter-flip'] : ''}`}
    >
      <div className={styles['kbc-chapter-art']}>{art}</div>
      <div className={styles['kbc-chapter-copy']}>{children}</div>
    </div>
  );
}

/** Kelly's own bio, in her words. Headings, bold and drawings were added. */
export default function KellyBio() {
  return (
    <>
      <section className={styles['kbc-story']} id="bio">
        <ul className={styles['kbc-story-facts']}>
          {FACTS.map((fact) => (
            <li key={fact.title}>
              <StoryIcon name={fact.icon} />
              <div>
                <strong>{fact.title}</strong>
                <span>{fact.body}</span>
              </div>
            </li>
          ))}
        </ul>

        <Chapter art={<KentuckyArt className={styles['kbc-story-art']} />}>
          <SectionEyebrow>In Her Words</SectionEyebrow>
          <h2 className={styles['kbc-h2']}>
            Rooted in <em>Northern Kentucky</em>
          </h2>
          <p>
            My roots run deep in{' '}
            <strong>
              Northern Kentucky, Greater Cincinnati, and the Appalachian
              communities of Kentucky
            </strong>{' '}
            where my family comes from. I grew up in Campbell County and have
            called Fort Thomas home for more than two decades, raising my three
            children in the community that helped shape me.
          </p>
          <p>
            These connections have instilled in me a deep appreciation for
            family, resilience, community, and{' '}
            <strong>the importance of showing up for one another.</strong>
          </p>
        </Chapter>

        {/* About Kelly, not her own words, so it is told in the third person. */}
        <Chapter
          flip
          art={
            <RootsArt
              className={`${styles['kbc-story-art']} ${styles['kbc-story-art-tall']}`}
            />
          }
        >
          <h2 className={styles['kbc-h2']}>
            Appalachian roots,{' '}
            <em>
              <span className={styles['kbc-nowrap']}>first-generation</span>{' '}
              graduate
            </em>
          </h2>
          <p>
            Kelly’s family comes from the Appalachian communities of Kentucky,
            where{' '}
            <strong>
              people look after one another and keep going when life gets heavy.
            </strong>{' '}
            She carries that with her into every session.
          </p>
          <p>
            She was also a first-generation college student, finding her way
            through a world that was new to her family. She finished, and then
            she went back for two more degrees.
          </p>
          <p>
            So she knows that overcoming adversity is rarely quick or tidy. If
            you are the first in your family to do something hard,{' '}
            <strong>including asking for help,</strong> you are in good company
            here.
          </p>
        </Chapter>

        <Chapter
          art={
            <BooksArt
              className={`${styles['kbc-story-art']} ${styles['kbc-story-art-tall']}`}
            />
          }
        >
          <h2 className={styles['kbc-h2']}>
            From the classroom to <em>the therapy room</em>
          </h2>
          <p>
            As a{' '}
            <strong>
              first-generation college graduate and three-time graduate of
              Northern Kentucky University
            </strong>
            , I earned my Bachelor’s degree in Education, Master of Education,
            and Master of Social Work. My educational and professional journey
            has been guided by a lifelong curiosity about people, a commitment
            to advocacy, and a belief in the potential for meaningful change.
          </p>
          <p>
            I began my career as a <strong>special education teacher</strong>,
            where I developed a profound appreciation for the individuality of
            each person and the importance of meeting people where they are.
            That experience inspired me to pursue a career in mental health,
            expanding my ability to support individuals and families through
            life’s many complexities.
          </p>
        </Chapter>
      </section>

      <section className={styles['kbc-warm-section']}>
        <div className={styles['kbc-page-inner']}>
          <div className={styles['kbc-career-intro']}>
            <h2 className={styles['kbc-h2']}>
              Many rooms, <em>one kind of listening</em>
            </h2>
            <p className={styles['kbc-body']}>
              Throughout my career, I have had the privilege of serving others
              in a variety of roles and settings, including special education,
              school counseling, mental health court, community-based mental
              health services, and outpatient therapy. These experiences have
              given me a broad perspective on the challenges people face and the
              many different paths toward healing, growth, and well-being.
            </p>
          </div>
          <ol className={styles['kbc-career']}>
            {CAREER.map((stop) => (
              <li key={stop.title}>
                <span className={styles['kbc-career-icon']}>
                  <StoryIcon name={stop.icon} />
                </span>
                <h3>{stop.title}</h3>
                <p>{stop.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className={styles['kbc-story']}>
        <Chapter
          flip
          art={
            <div className={styles['kbc-story-portrait']}>
              <div>
                <Image
                  src={portrait}
                  alt="Kelly Baker Curry smiling in a cream sweater"
                  fill
                  style={{ objectFit: 'cover', objectPosition: '50% 10%' }}
                  placeholder="blur"
                  sizes="(max-width: 880px) 320px, 420px"
                />
              </div>
              <SprigArt />
            </div>
          }
        >
          <h2 className={styles['kbc-h2']}>
            More than <em>clinical training</em>
          </h2>
          <p>
            I bring more than my clinical training into the therapy room. My
            experiences as a{' '}
            <strong>
              parent, educator, advocate, and clinical social worker
            </strong>{' '}
            have shaped how I understand people, relationships, and the
            complexities of everyday life.
          </p>
          <p>
            As a mother of three, I recognize both the joys and challenges of
            raising a family. As a former teacher, I understand the importance
            of patience, adaptability, and recognizing individual strengths.
          </p>
          <KidsArt className={styles['kbc-kids-art']} />
          <p>
            Together, these perspectives allow me to approach therapy with
            empathy, practicality, and{' '}
            <strong>
              a genuine appreciation for the realities of being human.
            </strong>
          </p>
        </Chapter>
      </section>

      <section className={styles['kbc-story-quote']}>
        <blockquote>
          I believe every person deserves to be treated as an individual,{' '}
          <em>not simply as another appointment on a schedule.</em>
        </blockquote>
        <p>Kelly Baker Curry</p>
      </section>

      <HomeOffice
        eyebrow="Her Own Practice"
        title={
          <>
            Why I chose <em>private practice</em>
          </>
        }
      >
        Today, as the owner of my own independent private practice, I have the
        opportunity to provide care in a way that reflects my personal and
        professional values. I chose private practice because I believe{' '}
        <strong>
          meaningful therapeutic relationships deserve time, attention, and
          intention.
        </strong>{' '}
        Having my own practice allows me to prioritize the individual needs of
        my clients, foster genuine connections, and create an environment where
        care feels personal rather than rushed.
      </HomeOffice>
    </>
  );
}
