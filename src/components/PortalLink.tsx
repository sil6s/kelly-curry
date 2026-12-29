import type { ReactNode } from 'react';
import { PORTAL_URL } from '../data/practice';
import styles from '../styles/Website.module.css';

/** Opens SimplePractice in a new tab: the Client Portal unless `href` says so. */
export default function PortalLink({
  href = PORTAL_URL,
  children = 'Client Portal',
  className,
  onClick,
}: {
  href?: string;
  children?: ReactNode;
  className?: string;
  onClick?: () => void;
}) {
  return (
    <a
      href={href}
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
