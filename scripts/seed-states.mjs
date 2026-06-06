/**
 * Seed script — populates Sanity with all 32 Mexican states.
 *
 * Usage:
 *   1. Make sure SANITY_API_TOKEN is in .env.local (Editor role from sanity.io/manage)
 *   2. Run: node scripts/seed-states.mjs
 */

import { createClient } from '@sanity/client';
import { config } from 'dotenv';
import { resolve } from 'path';

config({ path: resolve(process.cwd(), '.env.local') });

const client = createClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID,
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || 'production',
  apiVersion: '2024-10-01',
  token: process.env.SANITY_API_TOKEN,
  useCdn: false,
});

if (!process.env.SANITY_API_TOKEN) {
  console.error('Missing SANITY_API_TOKEN in .env.local');
  process.exit(1);
}

const STATES = [
  // ===== NORTE =====
  { slug: 'baja-california',       en: 'Baja California',       es: 'Baja California',       region: 'norte', capital: 'Mexicali',
    taglineEn: 'Pacific peninsula of vineyards, deserts and surf.',
    taglineEs: 'Península del Pacífico: viñedos, desiertos y surf.' },
  { slug: 'baja-california-sur',   en: 'Baja California Sur',   es: 'Baja California Sur',   region: 'norte', capital: 'La Paz',
    taglineEn: 'Sea of Cortez, whale sharks and white sand.',
    taglineEs: 'Mar de Cortés, tiburones ballena y arena blanca.' },
  { slug: 'sonora',                en: 'Sonora',                es: 'Sonora',                region: 'norte', capital: 'Hermosillo',
    taglineEn: 'Vast desert, indigenous heritage and Sierra Madre.',
    taglineEs: 'Desierto extenso, herencia indígena y Sierra Madre.' },
  { slug: 'chihuahua',             en: 'Chihuahua',             es: 'Chihuahua',             region: 'norte', capital: 'Chihuahua',
    taglineEn: 'Copper Canyon — deeper than the Grand Canyon.',
    taglineEs: 'Barranca del Cobre — más profunda que el Gran Cañón.' },
  { slug: 'coahuila',              en: 'Coahuila',              es: 'Coahuila',              region: 'norte', capital: 'Saltillo',
    taglineEn: 'Wine, dinosaurs and the world\'s biggest dune sea.',
    taglineEs: 'Vino, dinosaurios y el mar de dunas más grande del mundo.' },
  { slug: 'nuevo-leon',            en: 'Nuevo León',            es: 'Nuevo León',            region: 'norte', capital: 'Monterrey',
    taglineEn: 'Industrial heart with dramatic mountain skyline.',
    taglineEs: 'Corazón industrial con horizonte montañoso dramático.' },
  { slug: 'tamaulipas',            en: 'Tamaulipas',            es: 'Tamaulipas',            region: 'norte', capital: 'Ciudad Victoria',
    taglineEn: 'Gulf coast, sea turtles and citrus groves.',
    taglineEs: 'Costa del Golfo, tortugas marinas y huertos de cítricos.' },
  { slug: 'durango',               en: 'Durango',               es: 'Durango',               region: 'norte', capital: 'Durango',
    taglineEn: 'Old westerns filmed here — pine forests and silver mines.',
    taglineEs: 'Aquí se filmaron westerns — bosques de pino y minas de plata.' },
  { slug: 'sinaloa',               en: 'Sinaloa',               es: 'Sinaloa',               region: 'norte', capital: 'Culiacán',
    taglineEn: 'Mazatlán beaches and banda music country.',
    taglineEs: 'Playas de Mazatlán y tierra de la banda.' },

  // ===== BAJÍO =====
  { slug: 'jalisco',               en: 'Jalisco',               es: 'Jalisco',               region: 'bajio', capital: 'Guadalajara',
    taglineEn: 'Birthplace of tequila, mariachi and charrería.',
    taglineEs: 'Cuna del tequila, el mariachi y la charrería.' },
  { slug: 'guanajuato',            en: 'Guanajuato',            es: 'Guanajuato',            region: 'bajio', capital: 'Guanajuato',
    taglineEn: 'Colorful colonial alleys and silver-rush history.',
    taglineEs: 'Callejones coloniales coloridos e historia minera.' },
  { slug: 'queretaro',             en: 'Querétaro',             es: 'Querétaro',             region: 'bajio', capital: 'Santiago de Querétaro',
    taglineEn: 'Aqueduct, vineyards and high-desert wine country.',
    taglineEs: 'Acueducto, viñedos y ruta del vino en altiplano.' },
  { slug: 'aguascalientes',        en: 'Aguascalientes',        es: 'Aguascalientes',        region: 'bajio', capital: 'Aguascalientes',
    taglineEn: 'Hot springs, San Marcos fair and Posada art.',
    taglineEs: 'Aguas termales, Feria de San Marcos y arte de Posada.' },
  { slug: 'san-luis-potosi',       en: 'San Luis Potosí',       es: 'San Luis Potosí',       region: 'bajio', capital: 'San Luis Potosí',
    taglineEn: 'Huasteca waterfalls and Real de Catorce ghost town.',
    taglineEs: 'Cascadas de la Huasteca y Real de Catorce.' },
  { slug: 'zacatecas',             en: 'Zacatecas',             es: 'Zacatecas',             region: 'bajio', capital: 'Zacatecas',
    taglineEn: 'Pink quarry baroque city in the silver highlands.',
    taglineEs: 'Ciudad barroca de cantera rosa en el altiplano.' },

  // ===== CENTRO =====
  { slug: 'ciudad-de-mexico',      en: 'Mexico City',           es: 'Ciudad de México',      region: 'centro', capital: 'Ciudad de México',
    taglineEn: 'Mega-capital — Aztec ruins, art and street food.',
    taglineEs: 'Megacapital — ruinas aztecas, arte y comida callejera.' },
  { slug: 'estado-de-mexico',      en: 'State of Mexico',       es: 'Estado de México',      region: 'centro', capital: 'Toluca',
    taglineEn: 'Teotihuacán pyramids and Nevado de Toluca volcano.',
    taglineEs: 'Pirámides de Teotihuacán y Nevado de Toluca.' },
  { slug: 'morelos',               en: 'Morelos',               es: 'Morelos',                region: 'centro', capital: 'Cuernavaca',
    taglineEn: 'Eternal-spring valleys, haciendas and Tepoztlán.',
    taglineEs: 'Valles de eterna primavera, haciendas y Tepoztlán.' },
  { slug: 'puebla',                en: 'Puebla',                es: 'Puebla',                region: 'centro', capital: 'Puebla',
    taglineEn: 'Talavera tiles, mole and twin volcanoes.',
    taglineEs: 'Talavera, mole poblano y volcanes gemelos.' },
  { slug: 'tlaxcala',              en: 'Tlaxcala',              es: 'Tlaxcala',              region: 'centro', capital: 'Tlaxcala',
    taglineEn: 'Smallest state — Cacaxtla murals and bullfighting tradition.',
    taglineEs: 'El estado más pequeño — murales de Cacaxtla y tauromaquia.' },
  { slug: 'hidalgo',               en: 'Hidalgo',               es: 'Hidalgo',               region: 'centro', capital: 'Pachuca',
    taglineEn: 'Prismas de Santa María Regla and Huasteca highlands.',
    taglineEs: 'Prismas Basálticos y altos de la Huasteca.' },

  // ===== PACÍFICO =====
  { slug: 'nayarit',               en: 'Nayarit',               es: 'Nayarit',               region: 'pacifico', capital: 'Tepic',
    taglineEn: 'Sayulita surf, Marietas Islands and Huichol heritage.',
    taglineEs: 'Surf en Sayulita, Islas Marietas y arte huichol.' },
  { slug: 'colima',                en: 'Colima',                es: 'Colima',                region: 'pacifico', capital: 'Colima',
    taglineEn: 'Active volcano above palm-fringed coast.',
    taglineEs: 'Volcán activo sobre costa de palmeras.' },
  { slug: 'michoacan',             en: 'Michoacán',             es: 'Michoacán',             region: 'pacifico', capital: 'Morelia',
    taglineEn: 'Monarch butterfly sanctuary and Pátzcuaro lakes.',
    taglineEs: 'Santuario de mariposa monarca y lagos de Pátzcuaro.' },
  { slug: 'guerrero',              en: 'Guerrero',              es: 'Guerrero',              region: 'pacifico', capital: 'Chilpancingo',
    taglineEn: 'Acapulco cliffs, silver towns and Pacific surf.',
    taglineEs: 'Acantilados de Acapulco, pueblos plateros y surf.' },
  { slug: 'oaxaca',                en: 'Oaxaca',                es: 'Oaxaca',                region: 'pacifico', capital: 'Oaxaca de Juárez',
    taglineEn: 'Mezcal, Zapotec ruins and seven moles.',
    taglineEs: 'Mezcal, ruinas zapotecas y siete moles.' },

  // ===== SUR / SURESTE =====
  { slug: 'chiapas',               en: 'Chiapas',               es: 'Chiapas',               region: 'sur', capital: 'Tuxtla Gutiérrez',
    taglineEn: 'Jungle Maya ruins, Sumidero Canyon and Tzotzil culture.',
    taglineEs: 'Ruinas mayas en selva, Cañón del Sumidero y cultura tzotzil.' },
  { slug: 'tabasco',               en: 'Tabasco',               es: 'Tabasco',                region: 'sureste', capital: 'Villahermosa',
    taglineEn: 'Olmec colossal heads and dense tropical rivers.',
    taglineEs: 'Cabezas colosales olmecas y ríos tropicales.' },
  { slug: 'campeche',              en: 'Campeche',              es: 'Campeche',              region: 'sureste', capital: 'San Francisco de Campeche',
    taglineEn: 'Walled colonial port and untouched Maya jungle.',
    taglineEs: 'Puerto colonial amurallado y selva maya virgen.' },
  { slug: 'yucatan',               en: 'Yucatán',               es: 'Yucatán',               region: 'sureste', capital: 'Mérida',
    taglineEn: 'Chichén Itzá, haciendas and a thousand cenotes.',
    taglineEs: 'Chichén Itzá, haciendas y mil cenotes.' },
  { slug: 'quintana-roo',          en: 'Quintana Roo',          es: 'Quintana Roo',          region: 'sureste', capital: 'Chetumal',
    taglineEn: 'Riviera Maya — Tulum, Cancún, Holbox, Bacalar.',
    taglineEs: 'Riviera Maya — Tulum, Cancún, Holbox, Bacalar.' },

  // ===== GOLFO =====
  { slug: 'veracruz',              en: 'Veracruz',              es: 'Veracruz',              region: 'golfo', capital: 'Xalapa',
    taglineEn: 'Coffee mountains, son jarocho and El Tajín pyramids.',
    taglineEs: 'Sierras cafetaleras, son jarocho y pirámides de El Tajín.' },
];

function buildDoc(state, index) {
  return {
    _type: 'state',
    _id: `state-${state.slug}`,
    slug: { _type: 'slug', current: state.slug },
    name: { en: state.en, es: state.es },
    region: state.region,
    capital: state.capital,
    tagline: { en: state.taglineEn, es: state.taglineEs },
    order: index + 1,
    featured: false,
  };
}

async function run() {
  console.log(`Seeding ${STATES.length} states into Sanity...\n`);
  const tx = client.transaction();
  STATES.forEach((state, i) => {
    tx.createOrReplace(buildDoc(state, i));
  });

  try {
    await tx.commit();
    console.log(`✓ Successfully seeded ${STATES.length} states`);
    console.log('  Open http://localhost:3000/ to see them.');
  } catch (err) {
    console.error('✗ Seed failed:', err.message);
    process.exit(1);
  }
}

run();
