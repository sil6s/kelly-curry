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
  // The photo is cropped to fill the space, so a wide photo is drawn wider than
  // its frame. Ask for that width, or browsers pick a file that looks soft.
  const ratio = photo.width / photo.height;
  const sizes = `(max-width: 880px) max(100vw, ${Math.ceil(300 * ratio)}px), max(52vw, ${Math.ceil(640 * ratio)}px)`;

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
          sizes={sizes}
          quality={82}
          // Decode before painting. Otherwise the opening zoom on the homepage
          // can start with an empty frame when the photo is already cached.
          decoding="sync"
          priority
        />
      </div>
    </section>
  );
}
