import Image from 'next/image';
import { notFound } from 'next/navigation';
import { setRequestLocale } from 'next-intl/server';
import { PortableText } from '@portabletext/react';
import { client } from '@/sanity/lib/client';
import { guideBySlugQuery, guideSlugsQuery } from '@/lib/sanity/queries';
import Container from '@/components/ui/Container';
import { Link } from '@/i18n/navigation';
import styles from './page.module.css';

export const revalidate = 3600;

export async function generateStaticParams() {
  try {
    const slugs = await client.fetch(guideSlugsQuery);
    return (slugs || []).map((slug) => ({ slug }));
  } catch {
    return [];
  }
}

export async function generateMetadata({ params }) {
  const { locale, slug } = await params;
  try {
    const guide = await client.fetch(guideBySlugQuery, { locale, slug });
    if (!guide) return {};
    return { title: guide.title, description: guide.summary };
  } catch {
    return {};
  }
}

export default async function GuideDetailPage({ params }) {
  const { locale, slug } = await params;
  setRequestLocale(locale);

  let guide = null;
  try {
    guide = await client.fetch(guideBySlugQuery, { locale, slug });
  } catch {}

  if (!guide) notFound();

  return (
    <article>
      <Container narrow className={styles.intro}>
        {guide.durationDays && <span className={styles.duration}>{guide.durationDays} days</span>}
        <h1 className={styles.title}>{guide.title}</h1>
        {guide.summary && <p className={styles.summary}>{guide.summary}</p>}
        {guide.states?.length > 0 && (
          <ul className={styles.states} aria-label="States">
            {guide.states.map((s) => (
              <li key={s.slug}>
                <Link href={`/destinations/${s.slug}`} className={styles.stateLink}>
                  {s.name}
                </Link>
              </li>
            ))}
          </ul>
        )}
      </Container>

      {guide.coverImage?.url && (
        <div className={styles.cover}>
          <Image
            src={guide.coverImage.url}
            alt={guide.coverImage.alt || guide.title}
            fill
            priority
            sizes="100vw"
            className={styles.coverImage}
          />
        </div>
      )}

      {guide.body && (
        <Container narrow className={styles.body}>
          <div className={styles.prose}>
            <PortableText value={guide.body} />
          </div>
        </Container>
      )}
    </article>
  );
}
