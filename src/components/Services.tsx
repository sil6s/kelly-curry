import Image, { type StaticImageData } from 'next/image';
import Link from 'next/link';
import familyInMeadow from '../assets/images/family-in-meadow.jpg';
import fatherCarrying from '../assets/images/father-carrying-children.jpg';
import handsHeart from '../assets/images/hands-sharing-heart.jpg';
import yellowField from '../assets/images/woman-in-yellow-field.jpg';
import { SectionEyebrow } from './Atoms';
import styles from '../styles/Website.module.css';

const SERVICES: Array<{
  href: string;
  photo: StaticImageData;
  alt: string;
  position: string;
  title: string;
  body: string;
}> = [
  {
    href: '/services/individual-therapy',
    photo: yellowField,
    alt: 'Woman in a cream sweater looking out over yellow flowers',
    position: '50% center',
    title: 'Individual Therapy',
    body: 'Room to work through anxiety, grief, trauma, or a season of change.',
  },
  {
    href: '/services/couples-therapy',
    photo: handsHeart,
    alt: 'One hand passing a paper heart to another',
    position: '45% center',
    title: 'Couples Therapy',
    body: 'Help with trust, conflict, and feeling close again.',
  },
  {
    href: '/services/family-therapy',
    photo: familyInMeadow,
    alt: 'Family of four together in a meadow at sunset',
    position: '52% bottom',
    title: 'Family Therapy',
    body: 'Support for conflict, parenting stress, and reconnecting.',
  },
  {
    href: '/services/coparenting-therapy',
    photo: fatherCarrying,
    alt: 'Father carrying two small children through a field of poppies',
    position: '24% center',
    title: 'Coparenting Therapy or Divorce Support',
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
          Kelly offers therapy for individuals, couples, families, and{' '}
          <span className={styles['kbc-nowrap']}>co-parents</span>, with
          sessions in Fort Thomas, online, or a mix of both.
        </p>
      </div>
      <div className={styles['kbc-care-grid']}>
        {SERVICES.map((service) => (
          <Link
            key={service.href}
            href={service.href}
            className={styles['kbc-care-card']}
          >
            <div className={styles['kbc-care-arch']}>
              <Image
                src={service.photo}
                alt={service.alt}
                fill
                style={{ objectFit: 'cover', objectPosition: service.position }}
                placeholder="blur"
                sizes="(max-width: 640px) 112px, (max-width: 1000px) 300px, 280px"
              />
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
