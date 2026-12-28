import Image from 'next/image';
import healingHero from '../assets/images/healing-hero.jpg';
import { SectionEyebrow } from './Atoms';
import styles from '../styles/Website.module.css';

export default function Hero({
  onRequestConsultation,
}: {
  onRequestConsultation: () => void;
}) {
  return (
    <section className={styles['kbc-hero']} id="top">
      <div className={styles['kbc-hero-grid']}>
        <div className={styles['kbc-hero-text']}>
          <SectionEyebrow>
            Individuals, Couples, Families &amp; Co-parents
          </SectionEyebrow>
          <h1 className={`${styles['kbc-h1']} ${styles['kbc-hero-h1']}`}>
            Therapy in Fort&nbsp;Thomas, Kentucky
            <span className={styles['kbc-hero-sub']}>
              A calm space to <em>heal</em> and grow.
            </span>
          </h1>
          <p className={styles['kbc-hero-body']}>
            Kelly Baker Curry, LCSW is a therapist in Fort Thomas who meets with
            clients in person, online across Kentucky and Ohio, or a mix of
            both.
          </p>
          <div className={styles['kbc-hero-cta']}>
            <button
              className={styles['kbc-pill']}
              type="button"
              onClick={onRequestConsultation}
            >
              Schedule a Consultation
            </button>
            <a
              href="/services"
              className={`${styles['kbc-pill']} ${styles['kbc-pill-charcoal']}`}
            >
              View Services
            </a>
          </div>
        </div>
        <div className={styles['kbc-hero-photo']}>
          <Image
            src={healingHero}
            alt="Woman with open arms in a sunlit field"
            className={styles['kbc-photo-img']}
            placeholder="blur"
            sizes="(max-width: 880px) 100vw, 50vw"
            priority
          />
        </div>
      </div>
    </section>
  );
}
