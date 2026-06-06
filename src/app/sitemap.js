import { client } from '@/sanity/lib/client';
import {
  stateSlugsQuery,
  tourSlugsQuery,
  attractionSlugsQuery,
  blogPostSlugsQuery,
  guideSlugsQuery,
} from '@/lib/sanity/queries';
import { routing } from '@/i18n/routing';
import { getPathname } from '@/i18n/navigation';

const BASE = process.env.NEXT_PUBLIC_SITE_URL || 'https://mexpeditions.com';

function urlFor(href, params) {
  return routing.locales.reduce((acc, locale) => {
    const pathname = getPathname({ href: { pathname: href, params }, locale });
    acc[locale] = `${BASE}${pathname}`;
    return acc;
  }, {});
}

function buildEntry(href, params, changeFrequency = 'weekly', priority = 0.7) {
  const languages = urlFor(href, params);
  return routing.locales.map((locale) => ({
    url: languages[locale],
    alternates: { languages },
    changeFrequency,
    priority,
  }));
}

export default async function sitemap() {
  let stateSlugs = [];
  let tourSlugs = [];
  let attractionSlugs = [];
  let blogSlugs = [];
  let guideSlugs = [];

  try {
    [stateSlugs, tourSlugs, attractionSlugs, blogSlugs, guideSlugs] = await Promise.all([
      client.fetch(stateSlugsQuery),
      client.fetch(tourSlugsQuery),
      client.fetch(attractionSlugsQuery),
      client.fetch(blogPostSlugsQuery),
      client.fetch(guideSlugsQuery),
    ]);
  } catch {}

  const entries = [
    ...buildEntry('/', undefined, 'weekly', 1),
    ...buildEntry('/destinations', undefined, 'weekly', 0.9),
    ...buildEntry('/tours', undefined, 'weekly', 0.9),
    ...buildEntry('/attractions', undefined, 'weekly', 0.85),
    ...buildEntry('/guides', undefined, 'weekly', 0.8),
    ...buildEntry('/blog', undefined, 'weekly', 0.8),
    ...buildEntry('/how-it-works', undefined, 'monthly', 0.7),
    ...buildEntry('/why-mexpeditions', undefined, 'monthly', 0.7),
    ...buildEntry('/about', undefined, 'monthly', 0.6),
    ...buildEntry('/contact', undefined, 'monthly', 0.6),
    ...buildEntry('/faq', undefined, 'monthly', 0.6),
    ...buildEntry('/become-partner', undefined, 'monthly', 0.5),
    ...buildEntry('/cancellation-policy', undefined, 'yearly', 0.3),
    ...buildEntry('/terms', undefined, 'yearly', 0.3),
    ...buildEntry('/privacy', undefined, 'yearly', 0.3),
    ...(stateSlugs || []).flatMap((slug) =>
      buildEntry('/destinations/[slug]', { slug }, 'weekly', 0.85)
    ),
    ...(tourSlugs || []).flatMap((slug) =>
      buildEntry('/tours/[slug]', { slug }, 'weekly', 0.8)
    ),
    ...(attractionSlugs || []).flatMap((slug) =>
      buildEntry('/attractions/[slug]', { slug }, 'weekly', 0.75)
    ),
    ...(blogSlugs || []).flatMap((slug) =>
      buildEntry('/blog/[slug]', { slug }, 'weekly', 0.7)
    ),
    ...(guideSlugs || []).flatMap((slug) =>
      buildEntry('/guides/[slug]', { slug }, 'weekly', 0.75)
    ),
  ];

  return entries;
}
