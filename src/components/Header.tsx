'use client';

import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import LogoMark from './LogoMark';
import PortalLink from './PortalLink';
import styles from '../styles/Website.module.css';

type NavLink = { label: string; href: string };
type NavItem = NavLink & {
  groups?: Array<{
    heading?: string;
    links: NavLink[];
    /** Set apart under the list, for the page that covers the whole group. */
    more?: NavLink;
  }>;
  /** Shown across the bottom of the menu. */
  footer?: NavLink;
};

const NAV: NavItem[] = [
  {
    label: 'About',
    href: '/about',
    groups: [
      {
        links: [
          { label: 'Meet Kelly', href: '/about' },
          { label: 'How she works', href: '/approach' },
        ],
      },
    ],
  },
  {
    label: 'Therapy',
    href: '/services',
    groups: [
      {
        heading: 'Who is coming?',
        links: [
          { label: 'Individuals', href: '/services/individual-therapy' },
          { label: 'Couples', href: '/services/couples-therapy' },
          { label: 'Families', href: '/services/family-therapy' },
          { label: 'Co-parents', href: '/services/coparenting-therapy' },
        ],
        more: { label: 'Compare services', href: '/services' },
      },
      {
        heading: 'What do you need help with?',
        links: [
          { label: 'Anxiety', href: '/specialties/anxiety-therapy' },
          { label: 'Depression', href: '/specialties/depression-therapy' },
          { label: 'Grief', href: '/specialties/grief-counseling' },
          { label: 'Trauma', href: '/specialties/trauma-therapy' },
          {
            label: 'Stress and burnout',
            href: '/specialties/stress-and-burnout',
          },
        ],
        more: { label: 'See all specialties', href: '/specialties' },
      },
    ],
    footer: {
      label: 'Rather meet by video? See online therapy',
      href: '/online-therapy',
    },
  },
  { label: 'Fees', href: '/fees-insurance' },
  {
    label: 'Resources',
    href: '/resources',
    groups: [
      {
        links: [
          { label: 'New client forms', href: '/patient-resources' },
          { label: 'Blog and guides', href: '/resources' },
        ],
      },
    ],
  },
  { label: 'Contact', href: '/contact' },
];

/** Which menu item a page belongs to, so visitors can see where they are. */
const SECTION: Array<[RegExp, string]> = [
  [/^\/(about|approach)/, 'About'],
  [/^\/(services|specialties|online-therapy|areas-served)/, 'Therapy'],
  [/^\/(fees-insurance|insurance)/, 'Fees'],
  [/^\/(resources|patient-resources)/, 'Resources'],
  [/^\/contact/, 'Contact'],
];

export default function Header({
  onRequestConsultation,
}: {
  onRequestConsultation?: () => void;
}) {
  const pathname = usePathname() ?? '/';
  const section = SECTION.find(([pattern]) => pattern.test(pathname))?.[1];
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (menuOpen) {
      document.documentElement.style.overflow = 'hidden';
    } else {
      document.documentElement.style.overflow = '';
    }
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.documentElement.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [menuOpen]);

  return (
    <>
      <nav
        className={`${styles['kbc-nav']} ${scrolled ? styles['kbc-nav-scrolled'] : ''}`}
      >
        <a href="/" className={styles['kbc-nav-brand']}>
          <LogoMark />
          <span className={styles['kbc-nav-brand-text']}>
            <span className={styles['kbc-nav-wordmark']}>
              Kelly Baker Curry{' '}
              <span className={styles['kbc-nav-creds']}>MSW, MEd, LCSW</span>
            </span>
            <span className={styles['kbc-nav-descriptor']}>
              Therapy for life, love and family
            </span>
          </span>
        </a>
        <div className={styles['kbc-nav-links']}>
          {NAV.map((item) => (
            <div key={item.label} className={styles['kbc-nav-item']}>
              <a
                href={item.href}
                className={`${styles['kbc-nav-link']} ${section === item.label ? styles['kbc-nav-link-current'] : ''}`}
              >
                {item.label}
                {item.groups ? (
                  <svg viewBox="0 0 10 6" aria-hidden="true">
                    <path d="M1 1l4 4 4-4" />
                  </svg>
                ) : null}
              </a>
              {item.groups ? (
                <div className={styles['kbc-nav-dropdown']}>
                  {item.groups.map((group) => (
                    <div
                      key={group.heading ?? item.label}
                      className={styles['kbc-nav-group']}
                      role="group"
                      aria-label={group.heading ?? item.label}
                    >
                      {group.heading ? (
                        <div className={styles['kbc-nav-heading']}>
                          {group.heading}
                        </div>
                      ) : null}
                      {group.links.map((link) => (
                        <a
                          key={link.href}
                          href={link.href}
                          aria-current={
                            pathname === link.href ? 'page' : undefined
                          }
                        >
                          {link.label}
                        </a>
                      ))}
                      {group.more ? (
                        <a
                          href={group.more.href}
                          className={styles['kbc-nav-more']}
                          aria-current={
                            pathname === group.more.href ? 'page' : undefined
                          }
                        >
                          {group.more.label} →
                        </a>
                      ) : null}
                    </div>
                  ))}
                  {item.footer ? (
                    <a
                      href={item.footer.href}
                      className={styles['kbc-nav-footer']}
                      aria-current={
                        pathname === item.footer.href ? 'page' : undefined
                      }
                    >
                      {item.footer.label} →
                    </a>
                  ) : null}
                </div>
              ) : null}
            </div>
          ))}
          <PortalLink
            className={`${styles['kbc-pill']} ${styles['kbc-pill-outline']}`}
          />
          {onRequestConsultation ? (
            <button
              className={`${styles['kbc-pill']} ${styles['kbc-pill-charcoal']}`}
              type="button"
              onClick={onRequestConsultation}
            >
              Request an Appointment
            </button>
          ) : (
            <a
              className={`${styles['kbc-pill']} ${styles['kbc-pill-charcoal']}`}
              href="/#contact"
            >
              Request an Appointment
            </a>
          )}
        </div>
        <button
          className={styles['kbc-hamburger']}
          type="button"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((v) => !v)}
        >
          <span className={menuOpen ? styles['kbc-hamburger-open'] : ''}>
            <span />
            <span />
            <span />
          </span>
        </button>
      </nav>

      {menuOpen && (
        <div
          className={styles['kbc-mobile-menu']}
          role="dialog"
          aria-modal="true"
          aria-label="Navigation menu"
        >
          <nav className={styles['kbc-mobile-menu-links']}>
            {NAV.map((item) =>
              item.groups ? (
                <details
                  key={item.label}
                  className={styles['kbc-mobile-menu-group']}
                  open={section === item.label}
                >
                  <summary className={styles['kbc-mobile-menu-link']}>
                    {item.label}
                    <svg viewBox="0 0 10 6" aria-hidden="true">
                      <path d="M1 1l4 4 4-4" />
                    </svg>
                  </summary>
                  {item.groups.map((group) => (
                    <div
                      key={group.heading ?? item.label}
                      className={styles['kbc-mobile-menu-sub']}
                    >
                      {group.heading ? (
                        <div className={styles['kbc-nav-heading']}>
                          {group.heading}
                        </div>
                      ) : null}
                      {group.links.map((link) => (
                        <a
                          key={link.href}
                          href={link.href}
                          className={styles['kbc-mobile-menu-sublink']}
                          onClick={() => setMenuOpen(false)}
                        >
                          {link.label}
                        </a>
                      ))}
                      {group.more ? (
                        <a
                          href={group.more.href}
                          className={`${styles['kbc-mobile-menu-sublink']} ${styles['kbc-nav-more']}`}
                          onClick={() => setMenuOpen(false)}
                        >
                          {group.more.label} →
                        </a>
                      ) : null}
                    </div>
                  ))}
                  {item.footer ? (
                    <a
                      href={item.footer.href}
                      className={`${styles['kbc-mobile-menu-sublink']} ${styles['kbc-nav-footer']}`}
                      onClick={() => setMenuOpen(false)}
                    >
                      {item.footer.label} →
                    </a>
                  ) : null}
                </details>
              ) : (
                <div
                  key={item.label}
                  className={styles['kbc-mobile-menu-group']}
                >
                  <a
                    href={item.href}
                    className={styles['kbc-mobile-menu-link']}
                    onClick={() => setMenuOpen(false)}
                  >
                    {item.label}
                  </a>
                </div>
              ),
            )}
            {onRequestConsultation ? (
              <button
                className={`${styles['kbc-pill']} ${styles['kbc-mobile-menu-cta']}`}
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  onRequestConsultation();
                }}
              >
                Request an Appointment
              </button>
            ) : (
              <a
                className={`${styles['kbc-pill']} ${styles['kbc-mobile-menu-cta']}`}
                href="/#contact"
                onClick={() => setMenuOpen(false)}
              >
                Request an Appointment
              </a>
            )}
            <PortalLink
              className={`${styles['kbc-pill']} ${styles['kbc-pill-outline']} ${styles['kbc-mobile-menu-portal']}`}
              onClick={() => setMenuOpen(false)}
            >
              Client Portal
            </PortalLink>
            <p className={styles['kbc-mobile-menu-hint']}>
              The portal is for existing clients.
            </p>
          </nav>
        </div>
      )}
    </>
  );
}
