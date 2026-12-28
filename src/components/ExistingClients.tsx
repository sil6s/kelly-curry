import type { ReactNode } from 'react';
import { PHONE, PHONE_HREF } from '../data/practice';
import { SectionEyebrow } from './Atoms';
import PortalLink from './PortalLink';
import SoftIcon, { type SoftIconName } from './SoftIcon';
import styles from '../styles/Website.module.css';

const PORTAL_USES: Array<{ icon: SoftIconName; label: string }> = [
  { icon: 'clock', label: 'Manage your appointments' },
  { icon: 'page', label: 'Open documents and complete paperwork' },
  { icon: 'card', label: 'View and make payments' },
  { icon: 'chat', label: 'Send Kelly a secure message' },
];

/**
 * Sends current clients to the portal, and new visitors to the appointment
 * request instead. `newClientAction` is the page's own request button.
 */
export default function ExistingClients({
  newClientAction,
}: {
  newClientAction: ReactNode;
}) {
  return (
    <section className={styles['kbc-existing']} id="existing-clients">
      <div className={styles['kbc-existing-panel']}>
        <div>
          <SectionEyebrow>Existing Clients</SectionEyebrow>
          <h2 className={styles['kbc-h2']}>
            Already seeing Kelly? <em>Use your portal.</em>
          </h2>
          <p className={styles['kbc-body']}>
            The Client Portal is a secure place to handle the details between
            sessions. It is run by SimplePractice and opens in a new tab. Choose
            “I’m an existing client” to sign in.
          </p>
          <PortalLink className={styles['kbc-pill']}>
            Open the Client Portal
          </PortalLink>
        </div>
        <div>
          <ul>
            {PORTAL_USES.map((use) => (
              <li key={use.label}>
                <SoftIcon name={use.icon} />
                {use.label}
              </li>
            ))}
          </ul>
          <p className={styles['kbc-existing-note']}>
            What you see depends on the features turned on for your account.
            {PHONE && PHONE_HREF ? (
              <>
                {' '}
                Trouble signing in? Call or text{' '}
                <a href={PHONE_HREF} className={styles['kbc-text-link']}>
                  {PHONE}
                </a>
                .
              </>
            ) : null}
          </p>
        </div>
      </div>
      <div className={styles['kbc-existing-new']}>
        <p>
          <strong>New here?</strong> You do not need a portal account to get
          started. Send an appointment request first.
        </p>
        {newClientAction}
      </div>
    </section>
  );
}
