import { getTranslations, setRequestLocale } from 'next-intl/server';
import { client } from '@/sanity/lib/client';
import { allToursQuery, allStatesQuery } from '@/lib/sanity/queries';
import Container from '@/components/ui/Container';
import TourCard from '@/components/tours/TourCard';
import styles from './page.module.css';

export const revalidate = 3600;

export async function generateMetadata({ params }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'toursIndex' });
  return { title: t('metaTitle'), description: t('metaDescription') };
}

export default async function ToursIndexPage({ params }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations('toursIndex');

  let tours = [];
  let states = [];
  try {
    [tours, states] = await Promise.all([
      client.fetch(allToursQuery, { locale }),
      client.fetch(allStatesQuery, { locale }),
    ]);
  } catch {}

  return (
    <Container className={styles.page}>
      <header className={styles.header}>
        <h1 className={styles.title}>{t('title')}</h1>
        <p className={styles.subtitle}>{t('subtitle')}</p>
      </header>

      {tours.length === 0 ? (
        <p className={styles.empty}>{t('noResults')}</p>
      ) : (
        <div className={styles.grid}>
          {tours.map((tour) => (
            <TourCard key={tour.slug} tour={tour} />
          ))}
        </div>
      )}
    </Container>
  );
}
