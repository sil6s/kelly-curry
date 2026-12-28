import { PathArt } from './Illustrations';
import styles from '../styles/Website.module.css';

export default function PaceBand() {
  return (
    <section className={styles['kbc-pace']}>
      <div className={styles['kbc-pace-text']}>
        <div className={styles['kbc-eyebrow']}>At Your Pace</div>
        <h2 className={styles['kbc-h2']}>
          There’s no wrong pace <em>for&nbsp;healing.</em>
        </h2>
        <p className={styles['kbc-body']}>
          You will be heard. You will be met where you are. The work will be
          honest, and it will take the time it takes.
        </p>
      </div>
      <PathArt className={styles['kbc-pace-art']} />
    </section>
  );
}
