'use client';

import type { FormEvent } from 'react';
import { useState } from 'react';
import Turnstile from 'react-turnstile';
import PortalLink from './PortalLink';
import styles from '../styles/Website.module.css';

const CONTACT_REASONS = [
  'I have a general question',
  'I am a current client with an office question',
  'I need help with billing or payment',
  'I am a new client and want to start services',
  'Other',
];

const CURRENT_CLIENT_REASON = 'I am a current client with an office question';
const NEW_CLIENT_REASON = 'I am a new client and want to start services';
const GENERAL_REASON = 'I have a general question';
const CONTACT_METHODS = ['Email', 'Phone', 'Text'];
const siteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY ?? '';

type GeneralContactForm = {
  reason: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  preferredContactMethod: string;
  message: string;
  communicationAcknowledgment: boolean;
  companyWebsite: string;
};

const initialGeneralContactForm: GeneralContactForm = {
  reason: '',
  firstName: '',
  lastName: '',
  email: '',
  phone: '',
  preferredContactMethod: '',
  message: '',
  communicationAcknowledgment: false,
  companyWebsite: '',
};

/** General questions to the office. New clients are sent to the request form. */
export default function MessageForm() {
  const [generalForm, setGeneralForm] = useState<GeneralContactForm>(
    initialGeneralContactForm,
  );
  const [turnstileToken, setTurnstileToken] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<
    'idle' | 'success' | 'error'
  >('idle');

  const showGeneralForm =
    generalForm.reason !== '' && generalForm.reason !== NEW_CLIENT_REASON;
  const showNewClientRoute = generalForm.reason === NEW_CLIENT_REASON;

  function setField<K extends keyof GeneralContactForm>(
    field: K,
    value: GeneralContactForm[K],
  ) {
    setGeneralForm((prev) => ({ ...prev, [field]: value }));
    if (submitStatus !== 'idle') setSubmitStatus('idle');
  }

  function canSubmitGeneralContact() {
    return (
      showGeneralForm &&
      generalForm.firstName.trim() !== '' &&
      generalForm.lastName.trim() !== '' &&
      generalForm.email.trim() !== '' &&
      generalForm.preferredContactMethod !== '' &&
      generalForm.message.trim() !== '' &&
      generalForm.communicationAcknowledgment &&
      turnstileToken !== '' &&
      !submitting
    );
  }

  async function handleGeneralContactSubmit(event: FormEvent) {
    event.preventDefault();
    if (!canSubmitGeneralContact()) return;

    setSubmitting(true);
    setSubmitStatus('idle');

    try {
      const res = await fetch('/api/general-contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...generalForm, turnstileToken }),
      });

      if (!res.ok) throw new Error('Request failed');

      setGeneralForm(initialGeneralContactForm);
      setTurnstileToken('');
      setSubmitStatus('success');
    } catch {
      setSubmitStatus('error');
    } finally {
      setSubmitting(false);
    }
  }

  return submitStatus === 'success' ? (
    <div className={styles['kbc-contact-confirm']} role="status">
      <div className={styles['kbc-eyebrow']}>Message Received</div>
      <h3 className={styles['kbc-step-heading']}>
        Thank you. Your message has been received.
      </h3>
      <p className={styles['kbc-body']}>
        The office will follow up using your preferred contact method.
      </p>
    </div>
  ) : (
    <form
      className={styles['kbc-general-contact-form']}
      onSubmit={handleGeneralContactSubmit}
    >
      <input
        type="text"
        name="companyWebsite"
        value={generalForm.companyWebsite}
        onChange={(e) => setField('companyWebsite', e.target.value)}
        className={styles['kbc-honeypot']}
        aria-hidden="true"
        aria-label="Leave this field empty"
        tabIndex={-1}
        autoComplete="off"
      />

      <fieldset className={styles['kbc-choice-fieldset']}>
        <legend className={styles['kbc-field-label']}>
          What can we help you with?
        </legend>
        <div className={styles['kbc-choice-group']}>
          {CONTACT_REASONS.map((reason) => (
            <label
              key={reason}
              className={[
                styles['kbc-choice'],
                generalForm.reason === reason
                  ? styles['kbc-choice-selected']
                  : '',
              ]
                .filter(Boolean)
                .join(' ')}
            >
              <input
                type="radio"
                name="reason"
                value={reason}
                checked={generalForm.reason === reason}
                onChange={() => setField('reason', reason)}
                required
              />
              <span>{reason}</span>
            </label>
          ))}
        </div>
      </fieldset>

      {generalForm.reason === CURRENT_CLIENT_REASON ? (
        <p className={styles['kbc-step-note']}>
          The <PortalLink className={styles['kbc-text-link']} /> may be quicker
          for appointments, paperwork, and payments, and it is the right place
          for anything private.
        </p>
      ) : null}

      {showNewClientRoute ? (
        <div className={styles['kbc-new-client-route-card']}>
          <h3 className={styles['kbc-step-heading']}>
            Looking to begin therapy services?
          </h3>
          <p className={styles['kbc-body']}>
            The Appointment Request form is the best next step because it asks
            the right questions about service type, scheduling preferences, and
            payment options.
          </p>
          <p className={styles['kbc-body']}>
            To request services as a new client, please complete the Appointment
            Request form so the office can collect the right scheduling,
            service, and payment information.
          </p>
          <div className={styles['kbc-contact-page-cta-row']}>
            <a href="/#contact" className={styles['kbc-pill']}>
              Continue to Appointment Request
            </a>
            <button
              type="button"
              className={styles['kbc-step-back-btn']}
              onClick={() => setField('reason', GENERAL_REASON)}
            >
              I only have a general question
            </button>
          </div>
        </div>
      ) : null}

      {showGeneralForm ? (
        <div className={styles['kbc-general-contact-fields']}>
          <div className={styles['kbc-field-grid']}>
            <label className={styles['kbc-field']}>
              <span className={styles['kbc-field-label']}>First name</span>
              <input
                type="text"
                autoComplete="given-name"
                value={generalForm.firstName}
                maxLength={80}
                onChange={(e) => setField('firstName', e.target.value)}
                required
              />
            </label>
            <label className={styles['kbc-field']}>
              <span className={styles['kbc-field-label']}>Last name</span>
              <input
                type="text"
                autoComplete="family-name"
                value={generalForm.lastName}
                maxLength={80}
                onChange={(e) => setField('lastName', e.target.value)}
                required
              />
            </label>
          </div>
          <div className={styles['kbc-field-grid']}>
            <label className={styles['kbc-field']}>
              <span className={styles['kbc-field-label']}>Email</span>
              <input
                type="email"
                autoComplete="email"
                value={generalForm.email}
                maxLength={160}
                onChange={(e) => setField('email', e.target.value)}
                required
              />
            </label>
            <label className={styles['kbc-field']}>
              <span className={styles['kbc-field-label']}>Phone, optional</span>
              <input
                type="tel"
                autoComplete="tel"
                value={generalForm.phone}
                maxLength={40}
                onChange={(e) => setField('phone', e.target.value)}
              />
            </label>
          </div>

          <fieldset className={styles['kbc-choice-fieldset']}>
            <legend className={styles['kbc-field-label']}>
              Preferred contact method
            </legend>
            <div className={styles['kbc-choice-group']}>
              {CONTACT_METHODS.map((method) => (
                <label
                  key={method}
                  className={[
                    styles['kbc-choice'],
                    generalForm.preferredContactMethod === method
                      ? styles['kbc-choice-selected']
                      : '',
                  ]
                    .filter(Boolean)
                    .join(' ')}
                >
                  <input
                    type="radio"
                    name="preferredContactMethod"
                    value={method}
                    checked={generalForm.preferredContactMethod === method}
                    onChange={() => setField('preferredContactMethod', method)}
                    required
                  />
                  <span>{method}</span>
                </label>
              ))}
            </div>
          </fieldset>

          <label className={styles['kbc-field']}>
            <span className={styles['kbc-field-label']}>Message</span>
            <span className={styles['kbc-step-note']}>
              Please keep your message brief and avoid sharing sensitive
              clinical or emergency information.
            </span>
            <textarea
              rows={5}
              maxLength={750}
              value={generalForm.message}
              onChange={(e) => setField('message', e.target.value)}
              required
            />
            <span className={styles['kbc-char-count']}>
              {generalForm.message.length}/750
            </span>
          </label>

          <div className={styles['kbc-required-acks']}>
            <p className={styles['kbc-form-availability']}>
              If this is an emergency or crisis, call 911 or go to the nearest
              emergency room. This form is not monitored for urgent needs.
            </p>
            <p className={styles['kbc-form-availability']}>
              Please do not include detailed medical history, diagnoses,
              medications, insurance ID numbers, Social Security numbers, or
              urgent safety concerns in this form. This form is for general
              office communication only.
            </p>
            <label className={styles['kbc-check-choice']}>
              <input
                type="checkbox"
                checked={generalForm.communicationAcknowledgment}
                onChange={(e) =>
                  setField('communicationAcknowledgment', e.target.checked)
                }
                required
              />
              <span>
                I have reviewed this notice and understand this form is for
                general office communication only.
              </span>
            </label>
          </div>

          {siteKey ? (
            <div className={styles['kbc-turnstile-wrap']}>
              <Turnstile
                sitekey={siteKey}
                theme="light"
                onVerify={(token) => setTurnstileToken(token)}
                onExpire={() => setTurnstileToken('')}
                onError={() => setTurnstileToken('')}
              />
            </div>
          ) : (
            <p className={styles['kbc-step-note']}>
              Contact form verification is not configured.
            </p>
          )}

          {submitStatus === 'error' ? (
            <div className={styles['kbc-form-error']} role="alert">
              We could not send your message. Please call the office directly.
            </div>
          ) : null}

          <button
            type="submit"
            className={[
              styles['kbc-pill'],
              !canSubmitGeneralContact() ? styles['kbc-pill-disabled'] : '',
            ]
              .filter(Boolean)
              .join(' ')}
            disabled={!canSubmitGeneralContact()}
          >
            {submitting ? 'Sending...' : 'Send Message'}
          </button>
        </div>
      ) : null}
    </form>
  );
}
