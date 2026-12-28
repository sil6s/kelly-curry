import type { ReactNode } from 'react';
import { PORTAL_URL } from '../data/practice';
import styles from '../styles/Website.module.css';

/** Opens the SimplePractice Client Portal in a new tab. Sign-in happens there. */
export default function PortalLink({
  children = 'Client Portal',
  className,
  onClick,
}: {
  children?: ReactNode;
  className?: string;
  onClick?: () => void;
}) {
  return (
    <a
      href={PORTAL_URL}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
      onClick={onClick}
    >
      {children}
      <span className={styles['kbc-sr-only']}> (opens in a new tab)</span>
    </a>
  );
}
