import { defineRouting } from 'next-intl/routing';

export const routing = defineRouting({
  locales: ['en', 'es'],
  defaultLocale: 'en',
  localePrefix: 'as-needed',
  pathnames: {
    '/': '/',

    // Catalog
    '/destinations': { en: '/destinations', es: '/destinos' },
    '/destinations/[slug]': { en: '/destinations/[slug]', es: '/destinos/[slug]' },
    '/tours': { en: '/tours', es: '/tours' },
    '/tours/[slug]': { en: '/tours/[slug]', es: '/tours/[slug]' },
    '/attractions': { en: '/attractions', es: '/atracciones' },
    '/attractions/[slug]': { en: '/attractions/[slug]', es: '/atracciones/[slug]' },

    // Info / trust
    '/how-it-works': { en: '/how-it-works', es: '/como-funciona' },
    '/why-mexpeditions': { en: '/why-mexpeditions', es: '/por-que-mexpeditions' },
    '/faq': { en: '/faq', es: '/preguntas-frecuentes' },
    '/about': { en: '/about', es: '/nosotros' },
    '/contact': { en: '/contact', es: '/contacto' },

    // Partner
    '/become-partner': { en: '/become-partner', es: '/colaboraciones' },

    // Editorial
    '/blog': { en: '/blog', es: '/blog' },
    '/blog/[slug]': { en: '/blog/[slug]', es: '/blog/[slug]' },
    '/guides': { en: '/guides', es: '/guias' },
    '/guides/[slug]': { en: '/guides/[slug]', es: '/guias/[slug]' },

    // Legal
    '/cancellation-policy': { en: '/cancellation-policy', es: '/politica-de-cancelacion' },
    '/terms': { en: '/terms', es: '/terminos' },
    '/privacy': { en: '/privacy', es: '/privacidad' },
  },
});
