import Image from 'next/image';
import { notFound } from 'next/navigation';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { PortableText } from '@portabletext/react';
import { client } from '@/sanity/lib/client';
import { blogPostBySlugQuery, blogPostSlugsQuery } from '@/lib/sanity/queries';
import Container from '@/components/ui/Container';
import styles from './page.module.css';

export const revalidate = 3600;

export async function generateStaticParams() {
  try {
    const slugs = await client.fetch(blogPostSlugsQuery);
    return (slugs || []).map((slug) => ({ slug }));
  } catch {
    return [];
  }
}

export async function generateMetadata({ params }) {
  const { locale, slug } = await params;
  try {
    const post = await client.fetch(blogPostBySlugQuery, { locale, slug });
    if (!post) return {};
    return { title: post.title, description: post.excerpt };
  } catch {
    return {};
  }
}

export default async function BlogPostPage({ params }) {
  const { locale, slug } = await params;
  setRequestLocale(locale);

  let post = null;
  try {
    post = await client.fetch(blogPostBySlugQuery, { locale, slug });
  } catch {}

  if (!post) notFound();

  const publishedDate = post.publishedAt
    ? new Date(post.publishedAt).toLocaleDateString(locale, { year: 'numeric', month: 'long', day: 'numeric' })
    : null;

  return (
    <article>
      <Container narrow className={styles.intro}>
        {post.category && <span className={styles.category}>{post.category}</span>}
        <h1 className={styles.title}>{post.title}</h1>
        {post.excerpt && <p className={styles.excerpt}>{post.excerpt}</p>}
        <div className={styles.meta}>
          {post.author && <span>{post.author}</span>}
          {publishedDate && (
            <>
              <span aria-hidden="true">·</span>
              <time dateTime={post.publishedAt}>{publishedDate}</time>
            </>
          )}
          {post.readingMinutes && (
            <>
              <span aria-hidden="true">·</span>
              <span>{post.readingMinutes} min</span>
            </>
          )}
        </div>
      </Container>

      {post.coverImage?.url && (
        <div className={styles.cover}>
          <Image
            src={post.coverImage.url}
            alt={post.coverImage.alt || post.title}
            fill
            priority
            sizes="100vw"
            className={styles.coverImage}
          />
        </div>
      )}

      {post.body && (
        <Container narrow className={styles.body}>
          <div className={styles.prose}>
            <PortableText value={post.body} />
          </div>
        </Container>
      )}
    </article>
  );
}
