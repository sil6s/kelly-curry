'use client';

import { useState } from 'react';
import Approach from './Approach';
import BlogPreview from './BlogPreview';
import ConsultationModal from './ConsultationModal';
import Contact from './Contact';
import HomeOffice from './HomeOffice';
import PaceBand from './PaceBand';
import FlexibleSessions from './FlexibleSessions';
import Fees from './Fees';
import Footer from './Footer';
import Header from './Header';
import Hero from './Hero';
import HelpWith from './HelpWith';
import LocationArrival from './LocationArrival';
import MeetKelly from './MeetKelly';
import Office from './Office';
import PatientResourcesPreview from './PatientResourcesPreview';
import ProcessSteps from './ProcessSteps';
import Services from './Services';
import { homeFaq, faqSchema, breadcrumbSchema, SITE_URL } from '../data/seo';
import styles from '../styles/Website.module.css';

export default function SiteShell() {
  const [isConsultationOpen, setIsConsultationOpen] = useState(false);

  return (
    <>
      <Header onRequestConsultation={() => setIsConsultationOpen(true)} />
      <main>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify([
              faqSchema(homeFaq),
              breadcrumbSchema([{ name: 'Home', url: SITE_URL }]),
            ]).replace(/</g, '\\u003c'),
          }}
        />
        <Hero onRequestConsultation={() => setIsConsultationOpen(true)} />
        <MeetKelly />
        <HomeOffice />
        <Approach />
        <Services />
        <FlexibleSessions linen />
        <HelpWith />
        <PaceBand />
        <ProcessSteps
          onRequestConsultation={() => setIsConsultationOpen(true)}
        />
        <PatientResourcesPreview />
        <section className={styles['kbc-page-section-wrap']}>
          <div
            className={`${styles['kbc-page-inner']} ${styles['kbc-home-faq']}`}
          >
            <div className={styles['kbc-home-faq-header']}>
              <div className={styles['kbc-eyebrow']}>Questions</div>
              <h2 className={styles['kbc-page-h2']}>
                Questions about <em>beginning therapy.</em>
              </h2>
            </div>
            <div className={styles['kbc-faq-list']}>
              {homeFaq.map((faq) => (
                <details key={faq.question} className={styles['kbc-faq-item']}>
                  <summary>{faq.question}</summary>
                  <p>{faq.answer}</p>
                </details>
              ))}
            </div>
            <div className={styles['kbc-section-link-row']}>
              <a href="/services" className={styles['kbc-pill']}>
                Explore Services
              </a>
              <a href="/contact" className={styles['kbc-link-quiet']}>
                Ask a General Question
              </a>
            </div>
          </div>
        </section>
        <BlogPreview />
        <Contact />
        <Fees />
        <Office />
        <LocationArrival
          onRequestConsultation={() => setIsConsultationOpen(true)}
        />
      </main>
      <Footer />
      <ConsultationModal
        isOpen={isConsultationOpen}
        onClose={() => setIsConsultationOpen(false)}
      />
    </>
  );
}
