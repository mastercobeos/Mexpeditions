import Image from 'next/image';
import { notFound } from 'next/navigation';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { PortableText } from '@portabletext/react';
import { client } from '@/sanity/lib/client';
import { tourBySlugQuery, tourSlugsQuery, reviewsByTourQuery } from '@/lib/sanity/queries';
import Container from '@/components/ui/Container';
import { Link } from '@/i18n/navigation';
import ReviewCard from '@/components/shared/ReviewCard';
import { ShieldCheck } from 'lucide-react';
import styles from './page.module.css';

export const revalidate = 3600;

export async function generateStaticParams() {
  try {
    const slugs = await client.fetch(tourSlugsQuery);
    return (slugs || []).map((slug) => ({ slug }));
  } catch {
    return [];
  }
}

export async function generateMetadata({ params }) {
  const { locale, slug } = await params;
  try {
    const tour = await client.fetch(tourBySlugQuery, { locale, slug });
    if (!tour) return {};
    return {
      title: tour.title,
      description: tour.shortDescription,
    };
  } catch {
    return {};
  }
}

export default async function TourDetailPage({ params }) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const t = await getTranslations('tour');

  let tour = null;
  let reviews = [];
  try {
    [tour, reviews] = await Promise.all([
      client.fetch(tourBySlugQuery, { locale, slug }),
      client.fetch(reviewsByTourQuery, { locale, slug }),
    ]);
  } catch {}

  if (!tour) notFound();

  const durationText = tour.duration?.hours
    ? `${tour.duration.hours}h`
    : tour.duration?.days
    ? `${tour.duration.days}d`
    : null;

  return (
    <article>
      <section className={styles.hero}>
        {tour.image?.url && (
          <Image
            src={tour.image.url}
            alt={tour.image.alt || tour.title}
            fill
            priority
            sizes="100vw"
            className={styles.heroImage}
          />
        )}
        <div className={styles.heroOverlay} />
        <Container className={styles.heroInner}>
          {tour.state?.name && (
            <Link href={`/destinations/${tour.state.slug}`} className={styles.crumb}>
              {tour.state.name}
            </Link>
          )}
          <h1 className={styles.heroTitle}>{tour.title}</h1>
          {tour.shortDescription && <p className={styles.heroSubtitle}>{tour.shortDescription}</p>}
        </Container>
      </section>

      <Container narrow className={styles.body}>
        <div className={styles.verifiedBadge} title={t('verifiedOperatorTooltip')}>
          <ShieldCheck size={16} />
          <span>{t('verifiedOperator')}</span>
        </div>

        <dl className={styles.meta}>
          {durationText && (
            <div className={styles.metaItem}>
              <dt>{t('duration')}</dt>
              <dd>{durationText}</dd>
            </div>
          )}
          {tour.maxGroupSize && (
            <div className={styles.metaItem}>
              <dt>{t('groupSize')}</dt>
              <dd>{tour.maxGroupSize}</dd>
            </div>
          )}
          {tour.difficulty && (
            <div className={styles.metaItem}>
              <dt>{t('difficulty')}</dt>
              <dd className={styles.capitalize}>{tour.difficulty}</dd>
            </div>
          )}
        </dl>

        {tour.description && (
          <div className={styles.prose}>
            <PortableText value={tour.description} />
          </div>
        )}

        {tour.included?.length > 0 && (
          <section className={styles.listBlock}>
            <h2 className={styles.listTitle}>{t('includedTitle')}</h2>
            <ul className={styles.list}>
              {tour.included.map((item, i) => (
                <li key={i}>{item}</li>
              ))}
            </ul>
          </section>
        )}

        {tour.notIncluded?.length > 0 && (
          <section className={styles.listBlock}>
            <h2 className={styles.listTitle}>{t('notIncludedTitle')}</h2>
            <ul className={styles.list}>
              {tour.notIncluded.map((item, i) => (
                <li key={i}>{item}</li>
              ))}
            </ul>
          </section>
        )}

        {tour.itinerary?.length > 0 && (
          <section className={styles.listBlock}>
            <h2 className={styles.listTitle}>{t('itineraryTitle')}</h2>
            <ol className={styles.itinerary}>
              {tour.itinerary.map((step, i) => (
                <li key={i} className={styles.itineraryStep}>
                  {step.time && <span className={styles.itineraryTime}>{step.time}</span>}
                  <h3 className={styles.itineraryHeading}>{step.title}</h3>
                  {step.description && <p>{step.description}</p>}
                </li>
              ))}
            </ol>
          </section>
        )}

        <section className={styles.reviewsBlock}>
          <h2 className={styles.listTitle}>{t('reviewsTitle')}</h2>
          {reviews.length === 0 ? (
            <p className={styles.noReviews}>{t('noReviews')}</p>
          ) : (
            <div className={styles.reviewsGrid}>
              {reviews.map((review) => (
                <ReviewCard key={review._id} review={review} />
              ))}
            </div>
          )}
        </section>
      </Container>
    </article>
  );
}
