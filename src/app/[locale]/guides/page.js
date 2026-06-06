import Image from 'next/image';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { client } from '@/sanity/lib/client';
import { allGuidesQuery } from '@/lib/sanity/queries';
import { Link } from '@/i18n/navigation';
import Container from '@/components/ui/Container';
import styles from './page.module.css';

export const revalidate = 3600;

export async function generateMetadata({ params }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'guides' });
  return { title: t('metaTitle'), description: t('metaDescription') };
}

export default async function GuidesIndexPage({ params }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations('guides');

  let guides = [];
  try {
    guides = await client.fetch(allGuidesQuery, { locale });
  } catch {}

  return (
    <Container className={styles.page}>
      <header className={styles.header}>
        <h1 className={styles.title}>{t('title')}</h1>
        <p className={styles.subtitle}>{t('subtitle')}</p>
      </header>

      <div className={styles.grid}>
        {guides.map((guide) => (
          <Link key={guide.slug} href={`/guides/${guide.slug}`} className={styles.card}>
            <div className={styles.media}>
              {guide.coverImage?.url && (
                <Image
                  src={guide.coverImage.url}
                  alt={guide.coverImage.alt || guide.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className={styles.image}
                />
              )}
            </div>
            <div className={styles.body}>
              {guide.durationDays && <span className={styles.duration}>{guide.durationDays} days</span>}
              <h2 className={styles.cardTitle}>{guide.title}</h2>
              {guide.summary && <p className={styles.summary}>{guide.summary}</p>}
            </div>
          </Link>
        ))}
      </div>
    </Container>
  );
}
