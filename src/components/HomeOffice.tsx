import Image from 'next/image';
import homeOffice from '../assets/images/home-office.jpg';
import { SectionEyebrow } from './Atoms';
import SoftIcon from './SoftIcon';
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

export default function HomeOffice() {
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
        <div className={styles['kbc-homeoffice-text']}>
          <div>
            <SectionEyebrow>The Home Office</SectionEyebrow>
            <h2 className={styles['kbc-h2']}>
              A house in the trees, <em>not an office park</em>.
            </h2>
          </div>
          <p className={styles['kbc-body']}>
            In-person sessions are held at Kelly’s home office in Fort Thomas,
            Kentucky. It is quiet, private, and set back from the road, so
            coming to therapy feels less like an appointment and more like a
            place to exhale.
          </p>
        </div>
        <ul className={styles['kbc-homeoffice-points']}>
          {POINTS.map((point) => (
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
