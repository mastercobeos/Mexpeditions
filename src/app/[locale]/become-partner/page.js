import { getTranslations, setRequestLocale } from 'next-intl/server';
import Container from '@/components/ui/Container';
import Button from '@/components/ui/Button';
import styles from './page.module.css';

export async function generateMetadata({ params }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'becomePartner' });
  return { title: t('metaTitle'), description: t('metaDescription') };
}

export default async function BecomePartnerPage({ params }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations('becomePartner');

  const criteria = [
    t('criteria1'),
    t('criteria2'),
    t('criteria3'),
    t('criteria4'),
    t('criteria5'),
  ];

  return (
    <Container narrow className={styles.page}>
      <header className={styles.header}>
        <h1 className={styles.title}>{t('title')}</h1>
        <p className={styles.subtitle}>{t('subtitle')}</p>
      </header>

      <section className={styles.block}>
        <h2 className={styles.blockTitle}>{t('criteriaTitle')}</h2>
        <ul className={styles.list}>
          {criteria.map((c, i) => (
            <li key={i} className={styles.listItem}>
              <span className={styles.check} aria-hidden="true">✓</span>
              {c}
            </li>
          ))}
        </ul>
      </section>

      <section className={styles.applyBlock}>
        <h2 className={styles.blockTitle}>{t('applyTitle')}</h2>
        <p className={styles.applySubtitle}>{t('applySubtitle')}</p>
        <Button href="/contact" variant="primary" size="lg" className={styles.cta}>
          {t('applyTitle')}
        </Button>
      </section>
    </Container>
  );
}
