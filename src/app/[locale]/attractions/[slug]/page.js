import Image from 'next/image';
import { notFound } from 'next/navigation';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { PortableText } from '@portabletext/react';
import { client } from '@/sanity/lib/client';
import { attractionBySlugQuery, attractionSlugsQuery } from '@/lib/sanity/queries';
import Container from '@/components/ui/Container';
import { Link } from '@/i18n/navigation';
import styles from './page.module.css';

export const revalidate = 3600;

export async function generateStaticParams() {
  try {
    const slugs = await client.fetch(attractionSlugsQuery);
    return (slugs || []).map((slug) => ({ slug }));
  } catch {
    return [];
  }
}

export async function generateMetadata({ params }) {
  const { locale, slug } = await params;
  try {
    const attraction = await client.fetch(attractionBySlugQuery, { locale, slug });
    if (!attraction) return {};
    return {
      title: attraction.name,
      description: attraction.shortDescription,
    };
  } catch {
    return {};
  }
}

export default async function AttractionDetailPage({ params }) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const t = await getTranslations('attraction');

  let attraction = null;
  try {
    attraction = await client.fetch(attractionBySlugQuery, { locale, slug });
  } catch {}

  if (!attraction) notFound();

  return (
    <article>
      <section className={styles.hero}>
        {attraction.image?.url && (
          <Image
            src={attraction.image.url}
            alt={attraction.image.alt || attraction.name}
            fill
            priority
            sizes="100vw"
            className={styles.heroImage}
          />
        )}
        <div className={styles.heroOverlay} />
        <Container className={styles.heroInner}>
          {attraction.state?.name && (
            <Link href={`/destinations/${attraction.state.slug}`} className={styles.crumb}>
              {attraction.state.name}
            </Link>
          )}
          <h1 className={styles.heroTitle}>{attraction.name}</h1>
          {attraction.shortDescription && (
            <p className={styles.heroSubtitle}>{attraction.shortDescription}</p>
          )}
        </Container>
      </section>

      <Container narrow className={styles.body}>
        {attraction.description && (
          <div className={styles.prose}>
            <PortableText value={attraction.description} />
          </div>
        )}

        {attraction.highlights?.length > 0 && (
          <section className={styles.block}>
            <h2 className={styles.blockTitle}>{t('highlightsTitle')}</h2>
            <ul className={styles.list}>
              {attraction.highlights.map((h, i) => (
                <li key={i}>{h}</li>
              ))}
            </ul>
          </section>
        )}

        <dl className={styles.meta}>
          {attraction.openingHours && (
            <div className={styles.metaItem}>
              <dt>{t('openingHours')}</dt>
              <dd>{attraction.openingHours}</dd>
            </div>
          )}
          {attraction.bestTime && (
            <div className={styles.metaItem}>
              <dt>{t('bestTime')}</dt>
              <dd>{attraction.bestTime}</dd>
            </div>
          )}
        </dl>
      </Container>
    </article>
  );
}
