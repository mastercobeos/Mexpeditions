import Image from 'next/image';
import { notFound } from 'next/navigation';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { client } from '@/sanity/lib/client';
import {
  stateBySlugQuery,
  toursByStateQuery,
  attractionsByStateQuery,
  stateSlugsQuery,
  statesBySlugsQuery,
} from '@/lib/sanity/queries';
import { OUR_TOP_10, TRENDING_10, sortBySlugList } from '@/lib/stateRankings';
import Container from '@/components/ui/Container';
import TourCard from '@/components/tours/TourCard';
import AttractionCard from '@/components/attractions/AttractionCard';
import StateSlider from '@/components/destinations/StateSlider';
import styles from './page.module.css';

export const revalidate = 3600;

export async function generateStaticParams() {
  try {
    const slugs = await client.fetch(stateSlugsQuery);
    return (slugs || []).map((slug) => ({ slug }));
  } catch {
    return [];
  }
}

export async function generateMetadata({ params }) {
  const { locale, slug } = await params;
  try {
    const state = await client.fetch(stateBySlugQuery, { locale, slug });
    if (!state) return {};
    return {
      title: state.name,
      description: state.tagline || state.description?.slice(0, 160),
    };
  } catch {
    return {};
  }
}

export default async function StateDetailPage({ params }) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const t = await getTranslations('stateDetail');

  let state = null;
  let tours = [];
  let attractions = [];
  let topStates = [];
  let trendingStates = [];

  try {
    [state, tours, attractions, topStates, trendingStates] = await Promise.all([
      client.fetch(stateBySlugQuery, { locale, slug }),
      client.fetch(toursByStateQuery, { locale, slug }),
      client.fetch(attractionsByStateQuery, { locale, slug }),
      client.fetch(statesBySlugsQuery, { locale, slugs: OUR_TOP_10 }),
      client.fetch(statesBySlugsQuery, { locale, slugs: TRENDING_10 }),
    ]);
  } catch {}

  if (!state) notFound();

  const orderedTop = sortBySlugList(topStates || [], OUR_TOP_10);
  const orderedTrending = sortBySlugList(trendingStates || [], TRENDING_10);

  return (
    <article>
      <section className={styles.hero}>
        {state.heroImage?.url && (
          <Image
            src={state.heroImage.url}
            alt={state.heroImage.alt || state.name}
            fill
            priority
            sizes="100vw"
            className={styles.heroImage}
          />
        )}
        <div className={styles.heroOverlay} />
        <Container className={styles.heroInner}>
          {state.region && <span className={styles.heroEyebrow}>{state.region}</span>}
          <h1 className={styles.heroTitle}>{state.name}</h1>
          {state.tagline && <p className={styles.heroTagline}>{state.tagline}</p>}
        </Container>
      </section>

      <section className={styles.topSection}>
        <Container>
          <header className={styles.sectionHeader}>
            <h2 className={styles.sectionTitle}>{t('ourTop10Title')}</h2>
            <p className={styles.sectionSubtitle}>{t('ourTop10Subtitle')}</p>
          </header>
          <StateSlider states={orderedTop} currentSlug={state.slug} />
        </Container>
      </section>

      <section className={styles.topSection}>
        <Container>
          <header className={styles.sectionHeader}>
            <h2 className={styles.sectionTitle}>{t('trendingTitle')}</h2>
            <p className={styles.sectionSubtitle}>{t('trendingSubtitle')}</p>
          </header>
          <StateSlider states={orderedTrending} currentSlug={state.slug} />
        </Container>
      </section>

      {state.description && (
        <Container narrow className={styles.descBlock}>
          <p className={styles.desc}>{state.description}</p>
        </Container>
      )}

      <section className={styles.section}>
        <Container>
          <header className={styles.sectionHeader}>
            <h2 className={styles.sectionTitle}>{t('toursTitle', { state: state.name })}</h2>
            <p className={styles.sectionSubtitle}>{t('toursSubtitle')}</p>
          </header>
          {tours.length === 0 ? (
            <p className={styles.empty}>{t('noTours')}</p>
          ) : (
            <div className={styles.grid}>
              {tours.map((tour) => (
                <TourCard key={tour.slug} tour={tour} />
              ))}
            </div>
          )}
        </Container>
      </section>

      <section className={styles.section}>
        <Container>
          <header className={styles.sectionHeader}>
            <h2 className={styles.sectionTitle}>{t('attractionsTitle', { state: state.name })}</h2>
            <p className={styles.sectionSubtitle}>{t('attractionsSubtitle')}</p>
          </header>
          {attractions.length === 0 ? (
            <p className={styles.empty}>{t('noAttractions')}</p>
          ) : (
            <div className={styles.grid}>
              {attractions.map((attr) => (
                <AttractionCard key={attr.slug} attraction={attr} />
              ))}
            </div>
          )}
        </Container>
      </section>
    </article>
  );
}
