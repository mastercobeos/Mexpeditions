import { getTranslations, setRequestLocale } from 'next-intl/server';
import Container from '@/components/ui/Container';
import styles from '../legal.module.css';

export async function generateMetadata({ params }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'legal' });
  return { title: t('termsTitle'), description: t('termsSubtitle') };
}

export default async function TermsPage({ params }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations('legal');

  return (
    <Container narrow className={styles.page}>
      <header className={styles.header}>
        <h1 className={styles.title}>{t('termsTitle')}</h1>
        <p className={styles.subtitle}>{t('termsSubtitle')}</p>
        <p className={styles.updated}>{t('lastUpdated')}: —</p>
      </header>
      <div className={styles.prose}>
        <p>Content to be drafted.</p>
      </div>
    </Container>
  );
}
