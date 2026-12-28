import Image from 'next/image';
import Link from 'next/link';
import headshot from '../assets/images/kelly-in-office.jpg';
import { SectionEyebrow } from './Atoms';
import { SprigArt } from './Illustrations';
import styles from '../styles/Website.module.css';

/** Puts a face to the practice on pages that are otherwise all text. */
export default function MeetStrip() {
  return (
    <section className={styles['kbc-page-section-wrap']}>
      <div className={`${styles['kbc-page-inner']} ${styles['kbc-strip']}`}>
        <div className={styles['kbc-arch-wrap']}>
          <div className={styles['kbc-arch']}>
            <Image
              src={headshot}
              alt="Kelly Baker Curry, Licensed Clinical Social Worker"
              fill
              style={{ objectFit: 'cover', objectPosition: 'center top' }}
              placeholder="blur"
              sizes="240px"
            />
          </div>
          <SprigArt className={styles['kbc-arch-sprig']} />
        </div>
        <div>
          <SectionEyebrow>Who You Will Meet With</SectionEyebrow>
          <h2 className={styles['kbc-page-h2']}>
            You work directly <em>with Kelly.</em>
          </h2>
          <p className={styles['kbc-body']}>
            Kelly Baker Curry is a Licensed Clinical Social Worker, a former
            special education teacher, and a longtime Fort Thomas resident. Her
            practice is small and independently owned, so there is no hand-off
            and no rotating staff.
          </p>
          <Link href="/about#bio" className={styles['kbc-care-link']}>
            Read Kelly’s story →
          </Link>
        </div>
      </div>
    </section>
  );
}
