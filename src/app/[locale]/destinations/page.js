import { getTranslations, setRequestLocale } from 'next-intl/server';
import { client } from '@/sanity/lib/client';
import { allStatesQuery } from '@/lib/sanity/queries';
import Container from '@/components/ui/Container';
import StateCard from '@/components/destinations/StateCard';
import styles from './page.module.css';

export const revalidate = 3600;

export async function generateMetadata({ params }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'destinations' });
  return {
    title: t('metaTitle'),
    description: t('metaDescription'),
  };
}

export default async function DestinationsPage({ params }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations('destinations');

  let states = [];
  try {
    states = await client.fetch(allStatesQuery, { locale });
  } catch {}

  return (
    <Container>
      <header className={styles.header}>
        <h1 className={styles.title}>{t('title')}</h1>
        <p className={styles.subtitle}>{t('subtitle')}</p>
      </header>
      <div className={styles.grid}>
        {states.map((state) => (
          <StateCard key={state.slug} state={state} />
        ))}
      </div>
    </Container>
  );
}
