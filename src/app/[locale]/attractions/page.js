import { getTranslations, setRequestLocale } from 'next-intl/server';
import { client } from '@/sanity/lib/client';
import { allAttractionsQuery } from '@/lib/sanity/queries';
import Container from '@/components/ui/Container';
import AttractionCard from '@/components/attractions/AttractionCard';
import styles from './page.module.css';

export const revalidate = 3600;

export async function generateMetadata({ params }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'attractionsIndex' });
  return { title: t('metaTitle'), description: t('metaDescription') };
}

export default async function AttractionsIndexPage({ params }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations('attractionsIndex');

  let attractions = [];
  try {
    attractions = await client.fetch(allAttractionsQuery, { locale });
  } catch {}

  return (
    <Container className={styles.page}>
      <header className={styles.header}>
        <h1 className={styles.title}>{t('title')}</h1>
        <p className={styles.subtitle}>{t('subtitle')}</p>
      </header>

      <div className={styles.grid}>
        {attractions.map((attraction) => (
          <AttractionCard key={attraction.slug} attraction={attraction} />
        ))}
      </div>
    </Container>
  );
}
