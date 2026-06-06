const BASE = process.env.NEXT_PUBLIC_SITE_URL || 'https://mexpeditions.com';

export default function robots() {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/sanity/', '/api/', '/test-cards/', '/es/test-cards/'],
      },
    ],
    sitemap: `${BASE}/sitemap.xml`,
  };
}
