/**
 * Centralized GROQ queries.
 *
 * Convention: CARD_* projections are used in listings (1 image, minimal fields).
 * DETAIL_* projections are used in single-document detail pages.
 *
 * All localized fields are projected with `$locale` parameter:
 *   "title": coalesce(title[$locale], title.en)
 */

// ===================== STATES =====================

const STATE_CARD_FIELDS = `
  "slug": slug.current,
  "name": coalesce(name[$locale], name.en),
  "tagline": coalesce(tagline[$locale], tagline.en),
  region,
  capital,
  "heroImage": {
    "url": heroImage.asset->url + "?w=800&auto=format&q=75",
    "alt": coalesce(heroImage.alt, name.en)
  },
  "tourCount": count(*[_type == "tour" && references(^._id)]),
  "attractionCount": count(*[_type == "attraction" && references(^._id)])
`;

const STATE_DETAIL_FIELDS = `
  _id,
  "slug": slug.current,
  "name": coalesce(name[$locale], name.en),
  "tagline": coalesce(tagline[$locale], tagline.en),
  "description": coalesce(description[$locale], description.en),
  region,
  capital,
  "heroImage": {
    "url": heroImage.asset->url + "?w=1600&auto=format&q=80",
    "alt": coalesce(heroImage.alt, name.en)
  }
`;

export const allStatesQuery = `*[_type == "state"] | order(order asc, name.en asc) { ${STATE_CARD_FIELDS} }`;

export const featuredStatesQuery = `*[_type == "state" && featured == true] | order(order asc, name.en asc) { ${STATE_CARD_FIELDS} }`;

export const stateBySlugQuery = `*[_type == "state" && slug.current == $slug][0] { ${STATE_DETAIL_FIELDS} }`;

export const stateSlugsQuery = `*[_type == "state" && defined(slug.current)].slug.current`;

export const statesBySlugsQuery = `*[_type == "state" && slug.current in $slugs] { ${STATE_CARD_FIELDS} }`;

// ===================== TOURS =====================

const TOUR_CARD_FIELDS = `
  "slug": slug.current,
  "title": coalesce(title[$locale], title.en),
  "shortDescription": coalesce(shortDescription[$locale], shortDescription.en),
  category,
  priceUsd,
  difficulty,
  "duration": duration,
  "image": {
    "url": heroImage.asset->url + "?w=800&auto=format&q=75",
    "alt": coalesce(heroImage.alt, title.en)
  },
  "state": {
    "slug": state->slug.current,
    "name": coalesce(state->name[$locale], state->name.en)
  }
`;

const TOUR_DETAIL_FIELDS = `
  _id,
  "slug": slug.current,
  "title": coalesce(title[$locale], title.en),
  "shortDescription": coalesce(shortDescription[$locale], shortDescription.en),
  "description": coalesce(description[$locale], description.en),
  category,
  priceUsd,
  difficulty,
  duration,
  maxGroupSize,
  "included": coalesce(included[$locale], included.en),
  "notIncluded": coalesce(notIncluded[$locale], notIncluded.en),
  "itinerary": itinerary[] {
    time,
    "title": coalesce(title[$locale], title.en),
    "description": coalesce(description[$locale], description.en)
  },
  "image": {
    "url": heroImage.asset->url + "?w=1600&auto=format&q=80",
    "alt": coalesce(heroImage.alt, title.en)
  },
  "gallery": gallery[] {
    "url": asset->url + "?w=1600&auto=format&q=80",
    "alt": alt
  },
  "state": {
    "slug": state->slug.current,
    "name": coalesce(state->name[$locale], state->name.en)
  }
`;

export const toursByStateQuery = `*[_type == "tour" && state->slug.current == $slug] | order(featured desc, order asc) { ${TOUR_CARD_FIELDS} }`;

export const featuredToursQuery = `*[_type == "tour" && featured == true] | order(order asc) [0...6] { ${TOUR_CARD_FIELDS} }`;

export const allToursQuery = `*[_type == "tour"] | order(featured desc, order asc) { ${TOUR_CARD_FIELDS} }`;

export const tourBySlugQuery = `*[_type == "tour" && slug.current == $slug][0] { ${TOUR_DETAIL_FIELDS} }`;

export const tourSlugsQuery = `*[_type == "tour" && defined(slug.current)].slug.current`;

// ===================== ATTRACTIONS =====================

const ATTRACTION_CARD_FIELDS = `
  "slug": slug.current,
  "name": coalesce(name[$locale], name.en),
  "shortDescription": coalesce(shortDescription[$locale], shortDescription.en),
  kind,
  "image": {
    "url": heroImage.asset->url + "?w=800&auto=format&q=75",
    "alt": coalesce(heroImage.alt, name.en)
  },
  "state": {
    "slug": state->slug.current,
    "name": coalesce(state->name[$locale], state->name.en)
  }
`;

const ATTRACTION_DETAIL_FIELDS = `
  _id,
  "slug": slug.current,
  "name": coalesce(name[$locale], name.en),
  "shortDescription": coalesce(shortDescription[$locale], shortDescription.en),
  "description": coalesce(description[$locale], description.en),
  kind,
  "highlights": coalesce(highlights[$locale], highlights.en),
  "openingHours": coalesce(openingHours[$locale], openingHours.en),
  "bestTime": coalesce(bestTime[$locale], bestTime.en),
  location,
  "image": {
    "url": heroImage.asset->url + "?w=1600&auto=format&q=80",
    "alt": coalesce(heroImage.alt, name.en)
  },
  "gallery": gallery[] {
    "url": asset->url + "?w=1600&auto=format&q=80",
    "alt": alt
  },
  "state": {
    "slug": state->slug.current,
    "name": coalesce(state->name[$locale], state->name.en)
  }
`;

export const attractionsByStateQuery = `*[_type == "attraction" && state->slug.current == $slug] | order(featured desc, order asc) { ${ATTRACTION_CARD_FIELDS} }`;

export const allAttractionsQuery = `*[_type == "attraction"] | order(featured desc, order asc) { ${ATTRACTION_CARD_FIELDS} }`;

export const attractionBySlugQuery = `*[_type == "attraction" && slug.current == $slug][0] { ${ATTRACTION_DETAIL_FIELDS} }`;

export const attractionSlugsQuery = `*[_type == "attraction" && defined(slug.current)].slug.current`;

// ===================== TESTIMONIALS / FAQ / SETTINGS =====================

export const featuredTestimonialsQuery = `*[_type == "testimonial" && featured == true] | order(order asc) {
  _id,
  authorName,
  authorOrigin,
  rating,
  "quote": coalesce(quote[$locale], quote.en)
}`;

export const faqsByPageQuery = `*[_type == "faq" && page == $page] | order(order asc) {
  _id,
  "question": coalesce(question[$locale], question.en),
  "answer": coalesce(answer[$locale], answer.en)
}`;

export const siteSettingsQuery = `*[_type == "siteSettings"][0]{
  siteName,
  "tagline": coalesce(tagline[$locale], tagline.en),
  email, phone, whatsapp, socials
}`;

// ===================== REVIEWS =====================

const REVIEW_FIELDS = `
  _id,
  authorName,
  authorCountry,
  rating,
  dateOfExperience,
  verified,
  "title": coalesce(title[$locale], title.en),
  "body": coalesce(body[$locale], body.en),
  "authorImage": authorImage.asset->url + "?w=200&auto=format&q=75"
`;

export const reviewsByTourQuery = `*[_type == "review" && tour->slug.current == $slug] | order(dateOfExperience desc) { ${REVIEW_FIELDS} }`;

export const featuredReviewsQuery = `*[_type == "review" && featured == true] | order(order asc) [0...6] {
  ${REVIEW_FIELDS},
  "tour": {
    "slug": tour->slug.current,
    "title": coalesce(tour->title[$locale], tour->title.en)
  }
}`;

// ===================== BLOG =====================

const BLOG_CARD_FIELDS = `
  "slug": slug.current,
  "title": coalesce(title[$locale], title.en),
  "excerpt": coalesce(excerpt[$locale], excerpt.en),
  category,
  publishedAt,
  readingMinutes,
  author,
  "coverImage": {
    "url": coverImage.asset->url + "?w=800&auto=format&q=75",
    "alt": coalesce(coverImage.alt, title.en)
  }
`;

const BLOG_DETAIL_FIELDS = `
  _id,
  "slug": slug.current,
  "title": coalesce(title[$locale], title.en),
  "excerpt": coalesce(excerpt[$locale], excerpt.en),
  "body": coalesce(body[$locale], body.en),
  category,
  publishedAt,
  readingMinutes,
  author,
  "coverImage": {
    "url": coverImage.asset->url + "?w=1600&auto=format&q=80",
    "alt": coalesce(coverImage.alt, title.en)
  },
  "relatedState": relatedState->{
    "slug": slug.current,
    "name": coalesce(name[$locale], name.en)
  }
`;

export const allBlogPostsQuery = `*[_type == "blogPost"] | order(publishedAt desc) { ${BLOG_CARD_FIELDS} }`;

export const featuredBlogPostsQuery = `*[_type == "blogPost" && featured == true] | order(publishedAt desc) [0...3] { ${BLOG_CARD_FIELDS} }`;

export const blogPostBySlugQuery = `*[_type == "blogPost" && slug.current == $slug][0] { ${BLOG_DETAIL_FIELDS} }`;

export const blogPostSlugsQuery = `*[_type == "blogPost" && defined(slug.current)].slug.current`;

// ===================== GUIDES =====================

const GUIDE_CARD_FIELDS = `
  "slug": slug.current,
  "title": coalesce(title[$locale], title.en),
  "summary": coalesce(summary[$locale], summary.en),
  durationDays,
  publishedAt,
  "coverImage": {
    "url": coverImage.asset->url + "?w=800&auto=format&q=75",
    "alt": coalesce(coverImage.alt, title.en)
  },
  "states": states[]->{
    "slug": slug.current,
    "name": coalesce(name[$locale], name.en)
  }
`;

const GUIDE_DETAIL_FIELDS = `
  _id,
  "slug": slug.current,
  "title": coalesce(title[$locale], title.en),
  "summary": coalesce(summary[$locale], summary.en),
  "body": coalesce(body[$locale], body.en),
  durationDays,
  publishedAt,
  "coverImage": {
    "url": coverImage.asset->url + "?w=1600&auto=format&q=80",
    "alt": coalesce(coverImage.alt, title.en)
  },
  "states": states[]->{
    "slug": slug.current,
    "name": coalesce(name[$locale], name.en)
  }
`;

export const allGuidesQuery = `*[_type == "guide"] | order(order asc, publishedAt desc) { ${GUIDE_CARD_FIELDS} }`;

export const guideBySlugQuery = `*[_type == "guide" && slug.current == $slug][0] { ${GUIDE_DETAIL_FIELDS} }`;

export const guideSlugsQuery = `*[_type == "guide" && defined(slug.current)].slug.current`;
