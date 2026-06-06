'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import styles from './NewsletterSignup.module.css';

export default function NewsletterSignup() {
  const t = useTranslations('home');
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState('idle');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email) return;
    setStatus('success');
    setEmail('');
  };

  return (
    <section className={styles.section}>
      <div className={styles.inner}>
        <header className={styles.header}>
          <h2 className={styles.title}>{t('newsletterTitle')}</h2>
          <p className={styles.subtitle}>{t('newsletterSubtitle')}</p>
        </header>
        <form className={styles.form} onSubmit={handleSubmit}>
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="email@example.com"
            className={styles.input}
            aria-label="Email"
          />
          <button type="submit" className={styles.button}>
            {t('newsletterCta')}
          </button>
        </form>
        {status === 'success' && (
          <p className={styles.success}>✓ Thanks — we'll be in touch.</p>
        )}
      </div>
    </section>
  );
}
