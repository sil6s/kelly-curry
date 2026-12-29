import Image from 'next/image';
import nkuLogo from '../assets/images/nku-logo.png';
import styles from '../styles/Website.module.css';

const DEGREES = [
  { abbr: 'MSW', name: 'Master of Social Work' },
  { abbr: 'MEd', name: 'Master of Education' },
  { abbr: 'BA', name: 'Bachelor of Arts, Elementary and Special Education' },
];

const LICENSES = [
  {
    state: 'Kentucky',
    title: 'LCSW',
    number: '254297',
    verifyHref:
      'https://secure.kentucky.gov/formservices/BSW/LicenseVerification/search',
  },
  {
    state: 'Ohio',
    title: 'LISW',
    number: 'I.2304547',
    verifyHref: 'https://elicense.ohio.gov/oh_verifylicense',
  },
];

/** Education and licenses, each license linking to its state board's lookup. */
export default function Credentials() {
  return (
    <div className={styles['kbc-creds']}>
      <div className={styles['kbc-creds-panel']}>
        <div className={styles['kbc-creds-label']}>Education</div>
        <div className={styles['kbc-creds-school']}>
          <div className={styles['kbc-creds-logo']}>
            <Image
              src={nkuLogo}
              alt="Northern Kentucky University"
              sizes="80px"
            />
          </div>
          <ul>
            {DEGREES.map((degree) => (
              <li key={degree.abbr}>
                <strong>{degree.abbr}</strong> {degree.name}
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className={styles['kbc-creds-panel']}>
        <div className={styles['kbc-creds-label']}>Licensure</div>
        <ul className={styles['kbc-creds-licenses']}>
          {LICENSES.map((license) => (
            <li key={license.state}>
              <div>
                <strong>
                  {license.state} {license.title}
                </strong>
                <span>
                  <i className={styles['kbc-active-dot']} aria-hidden="true" />
                  Active, no. {license.number}
                </span>
              </div>
              <a
                href={license.verifyHref}
                target="_blank"
                rel="noreferrer"
                aria-label={`Verify ${license.state} license ${license.number} with the state (opens in a new tab)`}
              >
                Verify ↗
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
