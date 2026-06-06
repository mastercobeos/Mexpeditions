import Image from 'next/image';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { client } from '@/sanity/lib/client';
import { allBlogPostsQuery } from '@/lib/sanity/queries';
import { Link } from '@/i18n/navigation';
import Container from '@/components/ui/Container';
import styles from './page.module.css';

export const revalidate = 3600;

export async function generateMetadata({ params }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'blog' });
  return { title: t('metaTitle'), description: t('metaDescription') };
}

export default async function BlogIndexPage({ params }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations('blog');

  let posts = [];
  try {
    posts = await client.fetch(allBlogPostsQuery, { locale });
  } catch {}

  return (
    <Container className={styles.page}>
      <header className={styles.header}>
        <h1 className={styles.title}>{t('title')}</h1>
        <p className={styles.subtitle}>{t('subtitle')}</p>
      </header>

      <div className={styles.grid}>
        {posts.map((post) => (
          <Link key={post.slug} href={`/blog/${post.slug}`} className={styles.card}>
            <div className={styles.media}>
              {post.coverImage?.url && (
                <Image
                  src={post.coverImage.url}
                  alt={post.coverImage.alt || post.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className={styles.image}
                />
              )}
            </div>
            <div className={styles.body}>
              {post.category && <span className={styles.category}>{post.category}</span>}
              <h2 className={styles.cardTitle}>{post.title}</h2>
              {post.excerpt && <p className={styles.excerpt}>{post.excerpt}</p>}
            </div>
          </Link>
        ))}
      </div>
    </Container>
  );
}
