// Editorial rankings — curated by the Mexpeditions team.
// Used in state detail pages to surface "top 10" lists for discovery.

export const OUR_TOP_10 = [
  'quintana-roo',
  'yucatan',
  'ciudad-de-mexico',
  'oaxaca',
  'jalisco',
  'chiapas',
  'baja-california-sur',
  'guanajuato',
  'michoacan',
  'puebla',
];

export const TRENDING_10 = [
  'queretaro',
  'san-luis-potosi',
  'hidalgo',
  'baja-california',
  'chihuahua',
  'nayarit',
  'veracruz',
  'tlaxcala',
  'colima',
  'zacatecas',
];

export function sortBySlugList(states, slugs) {
  const index = new Map(slugs.map((s, i) => [s, i]));
  return [...states].sort(
    (a, b) => (index.get(a.slug) ?? 999) - (index.get(b.slug) ?? 999),
  );
}
