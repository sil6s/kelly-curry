import Image, { type StaticImageData } from 'next/image';
import type { ReactNode } from 'react';
import styles from '../styles/Website.module.css';

/** Page opening with copy on the left and a photo running to the edge. */
export default function PhotoHero({
  photo,
  alt,
  position,
  children,
}: {
  photo: StaticImageData;
  alt: string;
  /** CSS object-position, to keep the subject in frame. */
  position?: string;
  children: ReactNode;
}) {
  return (
    <section className={styles['kbc-photo-hero']}>
      <div className={styles['kbc-photo-hero-copy']}>{children}</div>
      <div className={styles['kbc-photo-hero-image']}>
        <Image
          src={photo}
          alt={alt}
          fill
          style={{ objectFit: 'cover', objectPosition: position }}
          placeholder="blur"
          sizes="(max-width: 880px) 100vw, 52vw"
          priority
        />
      </div>
    </section>
  );
}
