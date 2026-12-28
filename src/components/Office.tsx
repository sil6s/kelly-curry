import { SectionEyebrow } from './Atoms';
import { PHONE } from '../data/practice';
import SoftIcon from './SoftIcon';
import styles from '../styles/Website.module.css';

export default function Office() {
  return (
    <section className={styles['kbc-office']} id="office">
      <div className={styles['kbc-office-header']}>
        <SectionEyebrow>Visit the Office</SectionEyebrow>
        <h2 className={styles['kbc-h2']}>
          Fort Thomas, <em>Kentucky</em>.
        </h2>
      </div>
      <div className={styles['kbc-info-strip']}>
        <div className={styles['kbc-info-cell']}>
          <SoftIcon name="pin" />
          <div className={styles['kbc-info-label']}>Address</div>
          <div className={styles['kbc-info-value']}>
            337 Tower Hill Rd
            <br />
            Fort Thomas, KY 41075
          </div>
        </div>
        <div className={styles['kbc-info-cell']}>
          <SoftIcon name="clock" />
          <div className={styles['kbc-info-label']}>Hours</div>
          <div className={styles['kbc-info-value']}>
            Mon to Thu, 9am to 6pm
            <br />
            Virtual sessions Friday
          </div>
        </div>
        <div className={styles['kbc-info-cell']}>
          <SoftIcon name="mail" />
          <div className={styles['kbc-info-label']}>Contact</div>
          <div className={styles['kbc-info-value']}>
            contact@kbc-therapy.com
            {PHONE ? (
              <>
                <br />
                {PHONE}
              </>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}
