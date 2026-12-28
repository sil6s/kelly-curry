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
          <SectionEyebrow>Individuals, Couples, Families &amp; Co-parents</SectionEyebrow>
          <h1 className={styles['kbc-h1']}>
            Therapy in Fort Thomas, Kentucky: a calm space to <em>heal</em> and
            grow.
          </h1>
          <p className={styles['kbc-hero-body']}>
            Kelly Baker Curry, MSW, MEd, LCSW provides therapy in Fort Thomas,
            Kentucky, for individuals, couples, families, and co-parents, with
            services available for clients in Kentucky and Ohio.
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
            alt="A welcoming therapy office in Fort Thomas, Kentucky"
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
