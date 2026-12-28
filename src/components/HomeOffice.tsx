import Image from 'next/image';
import Link from 'next/link';
import type { ReactNode } from 'react';
import homeOffice from '../assets/images/home-office.jpg';
import { SectionEyebrow } from './Atoms';
import SoftIcon from './SoftIcon';
import { KentuckyArt } from './StoryArt';
import styles from '../styles/Website.module.css';

const POINTS = [
  {
    icon: 'leaf',
    title: 'Tucked away',
    body: 'A house at the top of a long driveway, surrounded by trees.',
  },
  {
    icon: 'key',
    title: 'Independently owned',
    body: 'This is Kelly’s own practice, not a corporate clinic.',
  },
  {
    icon: 'clock',
    title: 'Never rushed',
    body: 'No one is hurrying you in and out. There is room to settle in.',
  },
] as const;

const WAYS = [
  {
    icon: 'home',
    href: '/areas-served/northern-kentucky',
    title: 'In person',
    body: 'Monday to Thursday, 9am to 6pm, at the home office.',
  },
  {
    icon: 'chat',
    href: '/online-therapy',
    title: 'Online',
    body: 'Video sessions on Fridays, from anywhere in Kentucky or Ohio.',
  },
  {
    icon: 'compass',
    href: '/resources/in-person-or-online-therapy',
    title: 'A mix of both',
    body: 'Come in some weeks and meet by video on others, as times allow.',
  },
] as const;

/**
 * `waysToMeet` is the homepage version: a map and address beside the copy, and
 * notes on meeting in person, online, or both.
 * `eyebrow`, `title` and `children` replace the default copy beside the photo.
 */
export default function HomeOffice({
  waysToMeet,
  eyebrow = 'The Home Office',
  title,
  children,
}: {
  waysToMeet?: boolean;
  eyebrow?: string;
  title?: ReactNode;
  children?: ReactNode;
}) {
  const heading = title ?? (
    <>
      A house in the trees, <em>not an office park</em>.
    </>
  );
  const copy =
    children ??
    'In-person sessions are held at Kelly’s home office in Fort Thomas, Kentucky. It is quiet, private, and set back from the road, so coming to therapy feels less like an appointment and more like a place to exhale.';

  return (
    <section className={styles['kbc-homeoffice']} id="home-office">
      <div className={styles['kbc-homeoffice-inner']}>
        <Image
          src={homeOffice}
          alt="Kelly’s home office in Fort Thomas, a stone and brick house surrounded by trees at dusk"
          className={styles['kbc-homeoffice-photo']}
          placeholder="blur"
          sizes="(max-width: 1240px) 100vw, 1180px"
        />
        {waysToMeet ? (
          <div className={styles['kbc-homeoffice-map']}>
            <KentuckyArt className={styles['kbc-story-art']} />
            <div>
              <SectionEyebrow>{eyebrow}</SectionEyebrow>
              <h2 className={styles['kbc-h2']}>{heading}</h2>
              <p className={styles['kbc-body']}>{copy}</p>
              <address>
                <SoftIcon name="pin" />
                <span>
                  337 Tower Hill Road
                  <br />
                  Fort Thomas, KY 41075
                </span>
              </address>
              <Link
                href="/contact#directions"
                className={styles['kbc-text-link']}
              >
                Get directions
              </Link>
            </div>
          </div>
        ) : (
          <div className={styles['kbc-homeoffice-text']}>
            <div>
              <SectionEyebrow>{eyebrow}</SectionEyebrow>
              <h2 className={styles['kbc-h2']}>{heading}</h2>
            </div>
            <p className={styles['kbc-body']}>{copy}</p>
          </div>
        )}
        <ul className={styles['kbc-homeoffice-points']}>
          {waysToMeet
            ? WAYS.map((way) => (
                <li key={way.title}>
                  <SoftIcon name={way.icon} />
                  <h3>
                    <Link href={way.href}>{way.title} →</Link>
                  </h3>
                  <p>{way.body}</p>
                </li>
              ))
            : POINTS.map((point) => (
                <li key={point.title}>
                  <SoftIcon name={point.icon} />
                  <h3>{point.title}</h3>
                  <p>{point.body}</p>
                </li>
              ))}
        </ul>
      </div>
    </section>
  );
}
