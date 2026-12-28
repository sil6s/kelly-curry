import { PageCta } from '../components/ContentPageView';
import Fees from '../components/Fees';
import Footer from '../components/Footer';
import Header from '../components/Header';
import JsonLd from '../components/JsonLd';
import PageHero from '../components/PageHero';
import RelationshipCoverage from '../components/RelationshipCoverage';
import { breadcrumbSchema, faqSchema, feesFaq, SITE_URL } from '../data/seo';
import styles from '../styles/Website.module.css';

export default function FeesPage() {
  return (
    <>
      <Header />
      <main className={styles['kbc-page']}>
        <JsonLd
          data={[
            faqSchema(feesFaq),
            breadcrumbSchema([
              { name: 'Home', url: SITE_URL },
              { name: 'Fees & Insurance', url: `${SITE_URL}/fees-insurance` },
            ]),
          ]}
        />
        <PageHero path="/fees-insurance">
          <div className={styles['kbc-eyebrow']}>Fees &amp; Insurance</div>
          <h1 className={styles['kbc-h1']} style={{ maxWidth: '18ch' }}>
            Therapy fees and insurance
          </h1>
          <p className={styles['kbc-body']}>
            Review session fees, accepted insurance plans, and payment details
            before reaching out or starting an appointment request.
          </p>
        </PageHero>
        <Fees />
        <RelationshipCoverage />
        <section className={styles['kbc-page-section-wrap']}>
          <div className={styles['kbc-page-inner']}>
            <h2 className={styles['kbc-page-h2']}>Questions about cost</h2>
            <div className={styles['kbc-faq-list']}>
              {feesFaq.map((item) => (
                <details className={styles['kbc-faq-item']} key={item.question}>
                  <summary>{item.question}</summary>
                  <p>{item.answer}</p>
                </details>
              ))}
            </div>
            <div className={styles['kbc-section-link-row']}>
              <a
                href="/resources/therapy-cost-and-insurance"
                className={styles['kbc-link-quiet']}
              >
                What to ask your insurance company
              </a>
              <a href="/contact" className={styles['kbc-link-quiet']}>
                Contact the office
              </a>
            </div>
          </div>
        </section>
        <PageCta />
      </main>
      <Footer />
    </>
  );
}
