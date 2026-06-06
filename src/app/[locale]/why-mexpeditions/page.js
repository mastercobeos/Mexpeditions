import { getTranslations, setRequestLocale } from 'next-intl/server';
import Container from '@/components/ui/Container';
import styles from './page.module.css';

export async function generateMetadata({ params }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'whyUs' });
  return { title: t('metaTitle'), description: t('metaDescription') };
}

export default async function WhyMexpeditionsPage({ params }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations('whyUs');

  const pillars = [
    { title: t('p1Title'), desc: t('p1Desc') },
    { title: t('p2Title'), desc: t('p2Desc') },
    { title: t('p3Title'), desc: t('p3Desc') },
    { title: t('p4Title'), desc: t('p4Desc') },
  ];

  return (
    <Container narrow className={styles.page}>
      <header className={styles.header}>
        <h1 className={styles.title}>{t('title')}</h1>
        <p className={styles.subtitle}>{t('subtitle')}</p>
      </header>

      <div className={styles.grid}>
        {pillars.map((p, i) => (
          <article key={i} className={styles.card}>
            <h2 className={styles.cardTitle}>{p.title}</h2>
            <p className={styles.cardDesc}>{p.desc}</p>
          </article>
        ))}
      </div>
    </Container>
  );
}
