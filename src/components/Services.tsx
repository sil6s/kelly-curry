import Link from 'next/link';
import { SectionEyebrow } from './Atoms';
import { GardenArt, type GardenScene } from './Illustrations';
import styles from '../styles/Website.module.css';

const SERVICES: Array<{
  href: string;
  scene: GardenScene;
  background: string;
  title: string;
  body: string;
}> = [
  {
    href: '/services/individual-therapy',
    scene: 'individual',
    background: '#f7efeb',
    title: 'Individual Therapy',
    body: 'Room to work through anxiety, grief, trauma, or a season of change.',
  },
  {
    href: '/services/couples-therapy',
    scene: 'couple',
    background: '#eef1eb',
    title: 'Couples Therapy',
    body: 'Help with trust, conflict, and feeling close again.',
  },
  {
    href: '/services/family-therapy',
    scene: 'family',
    background: '#f8f3e9',
    title: 'Family Therapy',
    body: 'Support for conflict, parenting stress, and reconnecting.',
  },
  {
    href: '/services/coparenting-therapy',
    scene: 'coparents',
    background: '#f5f0f1',
    title: 'Co-parenting Therapy',
    body: 'Clearer communication and steadier decisions for your kids.',
  },
];

export default function Services() {
  return (
    <section className={styles['kbc-services']} id="services">
      <div className={styles['kbc-care-header']}>
        <SectionEyebrow>Services</SectionEyebrow>
        <h2 className={styles['kbc-h2']}>
          Support for you and <em>the people you love.</em>
        </h2>
        <p className={styles['kbc-body']}>
          Kelly offers therapy for individuals, couples, families, and
          co-parents, with sessions in Fort Thomas, online, or a mix of both.
        </p>
      </div>
      <div className={styles['kbc-care-grid']}>
        {SERVICES.map((service) => (
          <Link
            key={service.href}
            href={service.href}
            className={styles['kbc-care-card']}
          >
            <div
              className={styles['kbc-care-arch']}
              style={{ background: service.background }}
            >
              <GardenArt scene={service.scene} />
            </div>
            <h3>{service.title}</h3>
            <p>{service.body}</p>
            <span className={styles['kbc-care-link']}>Learn more →</span>
          </Link>
        ))}
      </div>
    </section>
  );
}
