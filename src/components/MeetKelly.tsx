import Image from 'next/image';
import headshot from '../assets/images/kelly-baker-curry-headshot.jpg';
import { SectionEyebrow } from './Atoms';
import Credentials from './Credentials';
import { SprigArt } from './Illustrations';
import styles from '../styles/Website.module.css';

export default function MeetKelly() {
  return (
    <section className={styles['kbc-meet']} id="meet-kelly">
      <div className={styles['kbc-meet-grid']}>
        <div className={styles['kbc-arch-wrap']}>
          <div className={styles['kbc-arch']}>
            <Image
              src={headshot}
              alt="Kelly Baker Curry, Licensed Clinical Social Worker"
              fill
              style={{ objectFit: 'cover', objectPosition: 'center top' }}
              placeholder="blur"
              sizes="300px"
            />
          </div>
          <SprigArt className={styles['kbc-arch-sprig']} />
        </div>
        <div className={styles['kbc-meet-text']}>
          <SectionEyebrow>About Kelly</SectionEyebrow>
          <h2 className={styles['kbc-h2']}>
            Kelly Baker Curry,{' '}
            <em className={styles['kbc-meet-credentials']}>MSW, MEd, LCSW</em>
          </h2>
          <div className={styles['kbc-meet-role']}>
            Licensed Clinical Social Worker serving Kentucky and Ohio
          </div>
          <p className={styles['kbc-body']}>
            Kelly grew up in Campbell County and has called Fort Thomas home for
            more than two decades. She began her career as a special education
            teacher, and went on to work in school counseling, mental health
            court, and community mental health before opening her own practice.
          </p>
          <p className={styles['kbc-body']}>
            With over 13 years of experience, she brings a calm, honest, and
            relational approach to her work with individuals, couples, families,
            and co-parents. She meets people where they are, without judgment.
          </p>

          <Credentials />

          <div className={styles['kbc-meet-tags']}>
            In-person • Telehealth • Fort Thomas, KY
          </div>
          <div className={styles['kbc-meet-cta']}>
            <a href="/about#bio" className={styles['kbc-link-quiet']}>
              Read Kelly’s story →
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
