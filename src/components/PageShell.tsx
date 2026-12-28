'use client';

import { createContext, useContext, useState, type ReactNode } from 'react';
import ConsultationModal from './ConsultationModal';
import type { AppointmentServiceType } from './ConsultationFlow';
import Footer from './Footer';
import Header from './Header';
import styles from '../styles/Website.module.css';

const RequestContext = createContext<() => void>(() => {});

/** Client wrapper so page content passed as children stays server-rendered. */
export default function PageShell({
  children,
  service,
}: {
  children: ReactNode;
  service?: AppointmentServiceType;
}) {
  const [isOpen, setIsOpen] = useState(false);
  const open = () => setIsOpen(true);

  return (
    <RequestContext.Provider value={open}>
      <Header onRequestConsultation={open} />
      <main className={styles['kbc-page']}>{children}</main>
      <Footer />
      <ConsultationModal
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        defaultService={service}
      />
    </RequestContext.Provider>
  );
}

export function RequestButton({
  children,
  quiet,
}: {
  children: ReactNode;
  /** An underlined link style, for when another button leads. */
  quiet?: boolean;
}) {
  const open = useContext(RequestContext);
  return (
    <button
      type="button"
      className={styles[quiet ? 'kbc-link-quiet' : 'kbc-pill']}
      onClick={open}
    >
      {children}
    </button>
  );
}
