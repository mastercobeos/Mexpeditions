# Mexpeditions — Project Rules

## Overview
Plataforma referente internacional para descubrir y reservar tours y atracciones turísticas por **estado de México**. La idea central:
- **Catálogo + consulta editorial** (Fase 1, actual): el usuario explora estados, ve tours y atracciones de cada uno.
- **Compra integrada** (Fase 2, pendiente): checkout con Stripe + base de datos de reservas en Supabase.

Estilo: elegante, minimalista, editorial — sin caer en cliché turístico ni saturación tropical.

## Tech Stack
- **Next.js 16** (App Router, JavaScript, Turbopack)
- **next-intl v4** — i18n con URL routing localizado (EN en `/`, ES en `/es/`) y pathnames traducidos
- **Sanity v5** — CMS para estados, tours, atracciones, testimonios, FAQ, settings
- **CSS Modules + clsx** — colocated styles, sin Tailwind
- **lucide-react** — iconografía
- **Vercel** — hosting
- **Fase 2 (pendiente)**: Stripe (checkout) + Supabase (DB de órdenes/reservas) + Resend (emails)

## Architecture
- `src/app/[locale]/` — todas las páginas públicas bajo el segmento de locale
- `src/app/api/` — API routes (fuera de `[locale]`)
- `src/app/sanity/` — Sanity Studio embebido en `/sanity`
- `src/components/` — organizado por dominio (`layout`, `home`, `destinations`, `tours`, `attractions`, `ui`)
- `src/lib/sanity/queries.js` — queries GROQ centralizadas (split CARD vs DETAIL)
- `src/sanity/lib/` — client y helpers de imagen de Sanity
- `src/sanity/schemaTypes/` — schemas (state, tour, attraction, testimonial, faq, siteSettings)
- `src/i18n/` — routing.js (con `pathnames` localizados), request.js, navigation.js
- `src/proxy.js` — middleware de next-intl (Next.js 16 usa `proxy.js` en vez de `middleware.js`)
- `messages/en.json` + `messages/es.json` — traducciones UI

## Key Patterns

### Contenido bilingüe en Sanity
Todos los campos de texto editorial son objetos `{ en, es }`. Las queries usan `$locale` y `coalesce(field[$locale], field.en)` como fallback.

### Card vs Detail split (queries.js)
- `STATE_CARD_FIELDS` / `TOUR_CARD_FIELDS` / `ATTRACTION_CARD_FIELDS`: solo lo visible en card + 1 hero image transformada (`?w=800&auto=format&q=75`)
- `STATE_DETAIL_FIELDS` / `TOUR_DETAIL_FIELDS` / `ATTRACTION_DETAIL_FIELDS`: todos los campos + galería completa (`?w=1600&auto=format&q=80`)
- **Nunca** traer `gallery[]` completo en un listado.

### ISR
Todas las páginas que consultan Sanity usan `export const revalidate = 3600` (1 hora). Esto cachea respuestas y evita golpear la API en cada request.

### Routing localizado
`src/i18n/routing.js` define `pathnames` traducidos:
- EN: `/destinations/[slug]`, `/tours/[slug]`, `/attractions/[slug]`, `/about`, `/contact`
- ES: `/destinos/[slug]`, `/tours/[slug]`, `/atracciones/[slug]`, `/nosotros`, `/contacto`

Usar `Link` y `useRouter` desde `@/i18n/navigation` — nunca desde `next/link` directamente en navegación interna.

### `setRequestLocale(locale)`
SIEMPRE llamar en server pages bajo `[locale]/` para que next-intl funcione con generación estática.

## Existing Components

### `ui/` — primitivas
- **`Button`** — variants: `primary` | `secondary` | `outline` | `ghost`. Sizes: `sm` | `md` | `lg`. Acepta `href` (renderiza como Link).
- **`Container`** — wrapper con max-width. Prop `narrow` para `--max-width-narrow`.

### `layout/`
- **`Header`** — fixed top, brand + nav + LanguageSwitcher. Glass background con blur.
- **`Footer`** — brand + nav links + copy.
- **`LanguageSwitcher`** — toggle EN/ES, usa `useRouter` para preservar pathname.

### `home/`
- **`HeroSection`** — full-width hero editorial sin imagen, solo tipografía + CTA.
- **`StatesGrid`** — grid responsivo de StateCards.

### `destinations/`
- **`StateCard`** — aspect-ratio 4:5, hover scale image, muestra nombre + tagline + counts.

### `tours/`
- **`TourCard`** — aspect-ratio 4:3, label de estado + título + short description.

### `attractions/`
- **`AttractionCard`** — aspect-ratio 3:4, label de tipo (`kind`) + nombre + descripción.

## Design Tokens (globals.css)

### Paleta
- Background: `#FAFAF7` (off-white papel artesanal)
- Primary: `#1B3A2F` (verde profundo selva)
- Accent: `#C9A961` (oro envejecido)
- Text: `#1A1A1A` (negro carbón)
- Muted: `#6B6862` (gris piedra)
- Line: `#E5E2DC` (borde sutil)

### Tipografía
- Display: **Fraunces** (variable `--font-display`) — titulares con personalidad
- Sans: **Inter** (variable `--font-sans`) — cuerpo, UI
- Font-weight bajo (400-500) — el peso lo da la tipografía, no la negrita

### Spacing
Escala basada en múltiplos de 0.25rem (`--space-1` a `--space-32`).

### Layout
- `--max-width: 1280px` (general)
- `--max-width-narrow: 880px` (artículos, contenido prose)
- `--header-height: 72px`

## URL Structure
**Catálogo**
- `/` y `/es` — Home (hero + grid de estados + HowItWorks + WhyUs + Newsletter)
- `/destinations` · `/es/destinos` — Todos los estados
- `/destinations/[slug]` · `/es/destinos/[slug]` — Estado con tours + atracciones
- `/tours` · `/es/tours` — Listado de todos los tours
- `/tours/[slug]` — Detalle de tour (con reviews + verified operator)
- `/attractions` · `/es/atracciones` — Listado de atracciones
- `/attractions/[slug]` · `/es/atracciones/[slug]` — Detalle de atracción

**Info / trust**
- `/how-it-works` · `/es/como-funciona`
- `/why-mexpeditions` · `/es/por-que-mexpeditions`
- `/faq` · `/es/preguntas-frecuentes` (FAQPage JSON-LD)
- `/about` · `/es/nosotros`
- `/contact` · `/es/contacto`

**Partners**
- `/become-partner` · `/es/colaboraciones` (aplicación de operadores)

**Editorial / SEO**
- `/blog` · `/es/blog` (+ `/[slug]`)
- `/guides` · `/es/guias` (+ `/[slug]`)

**Legal**
- `/cancellation-policy` · `/es/politica-de-cancelacion`
- `/terms` · `/es/terminos`
- `/privacy` · `/es/privacidad`

**Sistema**
- `/sanity` — Studio (bloqueado en robots.txt)

## SEO
- Cada página tiene `generateMetadata()` con title + description traducidos
- `metadataBase` configurado en root layout
- `sitemap.js` genera URLs para ambos idiomas con `alternates.languages`
- `robots.js` bloquea `/sanity/` y `/api/`
- Security headers en `next.config.mjs` (CSP, HSTS, X-Frame-Options, etc.)

## Code Hygiene
- CSS Modules colocados (`Component.module.css` junto a `Component.jsx`)
- camelCase en nombres de clase (`.heroImage`, no `.hero-image`)
- Sin prefijo del componente en las clases (el hash las namespacea)
- `clsx` para clases condicionales
- `@media` queries dentro del módulo, no en archivo global
- Imports absolutos con alias `@/*` para `src/*`
- Eliminar código muerto al sobrescribir (no dejar variantes huérfanas)
- Spanish para UI text, English para código (variables, comentarios, commits)

## Fase 2 — Pendiente
- Checkout: `/booking/[tourSlug]` → Stripe Checkout → confirmación
- Supabase: tabla `bookings`, `notifications`, `idempotency_keys`
- Resend para emails de confirmación + recordatorios
- State machine: pending → confirmed → completed/cancelled/refunded
- Webhooks de Stripe firmados con HMAC-SHA256
- Validación server-side de precios (nunca confiar en el cliente)

## Fase 3 — Futuro
- Admin dashboard (reservas, métricas)
- Calendario de disponibilidad
- Sistema de reviews (rating + comentarios)
- Blog para SEO content marketing
- Expediciones multi-día (itinerarios complejos)
- Experiencias ceremoniales prehispánicas como categoría destacada
