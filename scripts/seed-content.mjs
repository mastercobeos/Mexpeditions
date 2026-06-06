/**
 * Seed script — populates Sanity with attractions and tours for all 32 Mexican states.
 *
 * Run states seed first:   node scripts/seed-states.mjs
 * Then run content seed:   node scripts/seed-content.mjs
 *
 * Note: heroImage is left empty — add images later from the Sanity Studio.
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

const slugify = (s) =>
  s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

// ATTRACTIONS — { stateSlug: [{ en, es, kind, dEn, dEs }] }
const ATTRACTIONS = {
  'aguascalientes': [
    { en: 'San Marcos Quarter', es: 'Barrio de San Marcos', kind: 'cultural', dEn: 'Historic neighborhood and garden, the heart of the legendary San Marcos Fair.', dEs: 'Barrio histórico y su jardín, corazón de la legendaria Feria de San Marcos.' },
    { en: 'Tres Centurias Complex', es: 'Complejo Tres Centurias', kind: 'cultural', dEn: 'Old railway hub turned cultural quarter — museums, plazas and theaters.', dEs: 'Antigua estación ferroviaria reconvertida en complejo cultural con museos y plazas.' },
    { en: 'José Guadalupe Posada Museum', es: 'Museo José Guadalupe Posada', kind: 'museum', dEn: 'Museum honoring the engraver behind La Catrina and Mexican popular art.', dEs: 'Museo dedicado al grabador detrás de La Catrina y el arte popular mexicano.' },
    { en: 'Asientos Mining Town', es: 'Minas de Asientos', kind: 'city', dEn: 'Magical Town carved by silver tunnels and colonial-era stone streets.', dEs: 'Pueblo Mágico tallado por túneles de plata y calles coloniales empedradas.' },
  ],
  'baja-california': [
    { en: 'Valle de Guadalupe', es: 'Valle de Guadalupe', kind: 'cultural', dEn: 'The beating heart of Mexican wine — boutique vineyards in a sunburnt valley.', dEs: 'El corazón del vino mexicano — viñedos boutique en un valle dorado.' },
    { en: 'La Bufadora', es: 'La Bufadora', kind: 'natural', dEn: 'Marine geyser blasting Pacific spray skyward, near Ensenada.', dEs: 'Géiser marino que lanza el agua del Pacífico al cielo, cerca de Ensenada.' },
    { en: 'Rosarito Beaches', es: 'Playas de Rosarito', kind: 'beach', dEn: 'Pacific surf town minutes from the US border, famed for lobster and waves.', dEs: 'Pueblo surfero del Pacífico a minutos de la frontera, famoso por la langosta.' },
    { en: 'CECUT — Tijuana Cultural Center', es: 'Centro Cultural Tijuana (CECUT)', kind: 'museum', dEn: 'Iconic sphere-and-cube arts complex — exhibitions, IMAX and a fierce border culture.', dEs: 'Icónico complejo de esfera y cubo — exposiciones, IMAX y cultura fronteriza.' },
  ],
  'baja-california-sur': [
    { en: 'El Arco de Cabo San Lucas', es: 'El Arco de Cabo San Lucas', kind: 'natural', dEn: 'Iconic stone arch where the Pacific meets the Sea of Cortez.', dEs: 'Icónico arco de piedra donde el Pacífico se encuentra con el Mar de Cortés.' },
    { en: 'Playa Balandra', es: 'Playa Balandra', kind: 'beach', dEn: 'Turquoise shallows and the famous mushroom rock outside La Paz.', dEs: 'Aguas turquesa someras y el famoso hongo de piedra, cerca de La Paz.' },
    { en: 'Cabo Pulmo National Park', es: 'Parque Nacional Cabo Pulmo', kind: 'natural', dEn: 'Hard-coral reserve in the Sea of Cortez — a Pacific snorkeling paradise.', dEs: 'Reserva de coral duro en el Mar de Cortés — paraíso de esnórquel del Pacífico.' },
    { en: 'Todos Santos', es: 'Todos Santos', kind: 'city', dEn: 'Magical Town of artists, surfers and missions on the Pacific coast.', dEs: 'Pueblo Mágico de artistas, surfistas y misiones en la costa del Pacífico.' },
  ],
  'campeche': [
    { en: 'Calakmul', es: 'Calakmul', kind: 'archaeological', dEn: 'Massive Maya city deep in the jungle — pyramids breaking the canopy.', dEs: 'Enorme ciudad maya en medio de la selva — pirámides rompiendo el dosel.' },
    { en: 'Walled Historic Center of Campeche', es: 'Centro Histórico Amurallado de Campeche', kind: 'city', dEn: 'Pastel-colored colonial port still ringed by its 17th-century stone walls.', dEs: 'Puerto colonial de colores pastel rodeado por murallas del siglo XVII.' },
    { en: 'Isla de Aguada', es: 'Isla de Aguada', kind: 'natural', dEn: 'Sleepy fishing island where dolphins meet a calm lagoon and the open Gulf.', dEs: 'Isla pesquera tranquila donde los delfines se encuentran con la laguna y el Golfo.' },
    { en: 'Edzná', es: 'Edzná', kind: 'archaeological', dEn: 'Five-story Maya temple in a green plain — a quiet alternative to Uxmal.', dEs: 'Templo maya de cinco pisos en una llanura verde — alternativa silenciosa a Uxmal.' },
  ],
  'chiapas': [
    { en: 'Sumidero Canyon', es: 'Cañón del Sumidero', kind: 'natural', dEn: 'A kilometer-deep gorge cut by the Grijalva River, home to crocodiles and waterfalls.', dEs: 'Cañón de un kilómetro de profundidad cortado por el río Grijalva.' },
    { en: 'Palenque', es: 'Palenque', kind: 'archaeological', dEn: 'Maya royal city where jungle reclaims pyramids — the tomb of Pakal lies here.', dEs: 'Ciudad real maya donde la selva reclama las pirámides — aquí yace la tumba de Pakal.' },
    { en: 'Agua Azul & Misol-Há Waterfalls', es: 'Cascadas de Agua Azul y Misol-Há', kind: 'natural', dEn: 'Turquoise stepped pools and a 35-meter jungle curtain falls.', dEs: 'Pozas escalonadas turquesa y una cortina de agua selvática de 35 metros.' },
    { en: 'San Cristóbal de las Casas', es: 'San Cristóbal de las Casas', kind: 'city', dEn: 'Highland Magical Town of indigenous markets, amber and colonial chapels.', dEs: 'Pueblo Mágico de los Altos: mercados indígenas, ámbar y capillas coloniales.' },
  ],
  'chihuahua': [
    { en: 'Copper Canyon', es: 'Las Barrancas del Cobre', kind: 'natural', dEn: 'Six interlocking canyons larger and deeper than the Grand Canyon.', dEs: 'Seis cañones entrelazados más grandes y profundos que el Gran Cañón.' },
    { en: 'Basaseachi Falls', es: 'Cascadas de Basaseachi', kind: 'natural', dEn: 'Mexico\'s second-tallest waterfall — 246 meters cutting through pine country.', dEs: 'La segunda cascada más alta de México — 246 metros cortando bosque de pino.' },
    { en: 'Samalayuca Dunes', es: 'Dunas de Samalayuca', kind: 'natural', dEn: 'Wave-shaped golden dunes south of the US border.', dEs: 'Dunas doradas en forma de olas al sur de la frontera con EE.UU.' },
    { en: 'Creel', es: 'Creel', kind: 'city', dEn: 'Magical Town at the rim of the canyons — gateway to the Rarámuri Sierra.', dEs: 'Pueblo Mágico en el borde de las barrancas — puerta a la sierra Rarámuri.' },
  ],
  'ciudad-de-mexico': [
    { en: 'Historic Center', es: 'Centro Histórico', kind: 'city', dEn: 'Zócalo, Bellas Artes and Templo Mayor — five centuries layered on one plaza.', dEs: 'Zócalo, Bellas Artes y Templo Mayor — cinco siglos sobre una sola plaza.' },
    { en: 'National Museum of Anthropology', es: 'Museo Nacional de Antropología', kind: 'museum', dEn: 'The definitive museum of pre-Hispanic Mexico — Aztec, Maya and Olmec masterpieces.', dEs: 'El museo definitivo del México prehispánico — obras maestras aztecas, mayas y olmecas.' },
    { en: 'Xochimilco Canals', es: 'Xochimilco', kind: 'natural', dEn: 'Last surviving lake city — colorful trajineras drift among floating gardens.', dEs: 'Última ciudad lacustre — trajineras coloridas entre chinampas.' },
    { en: 'Frida Kahlo Blue House', es: 'Casa Azul de Frida Kahlo', kind: 'museum', dEn: 'The Coyoacán home where Frida painted, lived and died — preserved as she left it.', dEs: 'La casa de Coyoacán donde Frida pintó, vivió y murió — preservada tal cual.' },
  ],
  'coahuila': [
    { en: 'Cuatro Ciénegas — Blue Pools', es: 'Cuatro Ciénegas — Pozas Azules', kind: 'natural', dEn: 'Crystal desert oasis with endemic species found nowhere else on Earth.', dEs: 'Oasis cristalino del desierto con especies endémicas únicas en el planeta.' },
    { en: 'Parras de la Fuente Vineyards', es: 'Viñedos de Parras de la Fuente', kind: 'cultural', dEn: 'Casa Madero — the oldest winery in the Americas, founded 1597.', dEs: 'Casa Madero — la vinícola más antigua de América, fundada en 1597.' },
    { en: 'Desert Museum, Saltillo', es: 'Museo del Desierto, Saltillo', kind: 'museum', dEn: 'Living museum of the Chihuahuan Desert — dinosaurs to cactus ecology.', dEs: 'Museo vivo del Desierto Chihuahuense — desde dinosaurios hasta cactáceas.' },
  ],
  'colima': [
    { en: 'Manzanillo Port', es: 'Puerto de Manzanillo', kind: 'beach', dEn: 'Mexico\'s busiest Pacific port with twin bays, beaches and seafood culture.', dEs: 'El puerto más activo del Pacífico mexicano — bahías gemelas y cultura marisquera.' },
    { en: 'Comala', es: 'Comala', kind: 'city', dEn: 'White Magical Town immortalized by Juan Rulfo — colonnaded plaza, ponche and song.', dEs: 'Pueblo Mágico blanco inmortalizado por Juan Rulfo — portales, ponche y trova.' },
    { en: 'Volcán de Fuego', es: 'Volcán de Fuego', kind: 'natural', dEn: 'One of the most active volcanoes in North America — smoke crowns its summit.', dEs: 'Uno de los volcanes más activos de Norteamérica — humo corona su cima.' },
    { en: 'El Chanal', es: 'El Chanal', kind: 'archaeological', dEn: 'Pre-Hispanic ceremonial center with rare carved stelae at the volcano\'s foot.', dEs: 'Centro ceremonial prehispánico con estelas talladas al pie del volcán.' },
  ],
  'durango': [
    { en: 'Old West Movie Set', es: 'Paseo del Viejo Oeste', kind: 'cultural', dEn: 'Working film set where dozens of westerns were shot — saloons and gunfights.', dEs: 'Set de filmación activo donde se rodaron decenas de westerns — saloons y duelos.' },
    { en: 'Durango Historic Center', es: 'Centro Histórico de Durango', kind: 'city', dEn: 'Baroque cathedral, pink quarry mansions and one of Mexico\'s purest colonial cores.', dEs: 'Catedral barroca, casonas de cantera rosa y uno de los centros coloniales más puros.' },
    { en: 'Mexiquillo Natural Park', es: 'Parque Natural Mexiquillo', kind: 'natural', dEn: 'High pine forest with basalt cliffs, waterfalls and movie-famous granite columns.', dEs: 'Alto bosque de pino con acantilados de basalto, cascadas y columnas de granito.' },
    { en: 'Zone of Silence', es: 'Zona del Silencio', kind: 'natural', dEn: 'Magnetic-field desert anomaly where radios go silent — meteorites and dunes.', dEs: 'Anomalía magnética en el desierto donde la radio enmudece — meteoritos y dunas.' },
  ],
  'estado-de-mexico': [
    { en: 'Teotihuacán', es: 'Teotihuacán', kind: 'archaeological', dEn: 'City of the Gods — pyramids of the Sun and Moon along the Avenue of the Dead.', dEs: 'Ciudad de los Dioses — pirámides del Sol y la Luna sobre la Calzada de los Muertos.' },
    { en: 'Nevado de Toluca', es: 'Nevado de Toluca', kind: 'natural', dEn: 'Dormant volcano with two crater lakes — Mexico\'s highest accessible peak.', dEs: 'Volcán dormido con dos lagunas en su cráter — uno de los picos más accesibles.' },
    { en: 'Valle de Bravo', es: 'Valle de Bravo', kind: 'city', dEn: 'Pine-rimmed lake town for sailing, paragliding and weekend escapes.', dEs: 'Pueblo lacustre rodeado de pinos — vela, parapente y escapadas de fin de semana.' },
    { en: 'Malinalco', es: 'Malinalco', kind: 'archaeological', dEn: 'Magical Town beneath a temple carved directly from the mountain\'s living rock.', dEs: 'Pueblo Mágico bajo un templo tallado directamente en la roca viva del cerro.' },
  ],
  'guanajuato': [
    { en: 'San Miguel de Allende', es: 'San Miguel de Allende', kind: 'city', dEn: 'Pink neogothic parish, cobbled streets and the gold standard of colonial Mexico.', dEs: 'Parroquia neogótica rosa, calles empedradas y máximo exponente colonial.' },
    { en: 'Juárez Theater & Kiss Alley', es: 'Teatro Juárez y Callejón del Beso', kind: 'cultural', dEn: 'Belle Époque theater steps and the legendary balcony-to-balcony lovers\' alley.', dEs: 'Escalinata Belle Époque y el legendario callejón de los balcones de amantes.' },
    { en: 'La Valenciana Mines', es: 'Minas de la Valenciana', kind: 'cultural', dEn: 'Colonial silver mines that bankrolled the Spanish Empire — descend into the shaft.', dEs: 'Minas coloniales de plata que financiaron al imperio español — desciende al tiro.' },
    { en: 'Dolores Hidalgo', es: 'Dolores Hidalgo', kind: 'city', dEn: 'Where Father Hidalgo rang the bell that started Mexico\'s war of independence.', dEs: 'Donde el cura Hidalgo tocó la campana que inició la independencia de México.' },
  ],
  'guerrero': [
    { en: 'La Quebrada Cliffs', es: 'La Quebrada', kind: 'natural', dEn: 'Acapulco\'s 35-meter cliff where divers leap into a narrow Pacific gorge.', dEs: 'Acantilado acapulqueño de 35 metros donde los clavadistas saltan al Pacífico.' },
    { en: 'Ixtapa Zihuatanejo Beaches', es: 'Playas de Ixtapa Zihuatanejo', kind: 'beach', dEn: 'Twin bays — modern resort city and fishing-village charm side by side.', dEs: 'Bahías gemelas — ciudad resort moderna y encanto de pueblo pesquero.' },
    { en: 'Cacahuamilpa Caves', es: 'Grutas de Cacahuamilpa', kind: 'natural', dEn: 'One of the world\'s largest cave systems — vaulted stalactite cathedrals.', dEs: 'Uno de los sistemas de cavernas más grandes del mundo — catedrales de estalactitas.' },
    { en: 'Taxco — Silver Town', es: 'Taxco', kind: 'city', dEn: 'Whitewashed Magical Town clinging to a hillside — silver capital of the Americas.', dEs: 'Pueblo Mágico blanco aferrado a la ladera — capital platera de América.' },
  ],
  'hidalgo': [
    { en: 'Basaltic Prisms', es: 'Prismas Basálticos', kind: 'natural', dEn: 'Geometric basalt columns in Santa María Regla — hexagons crowned with waterfalls.', dEs: 'Columnas geométricas de basalto en Santa María Regla, coronadas por cascadas.' },
    { en: 'Tolantongo Caves & Pools', es: 'Grutas de Tolantongo', kind: 'natural', dEn: 'Hot-spring caves and cliffside pools terraced over a turquoise canyon.', dEs: 'Grutas termales y pozas colgantes sobre un cañón turquesa.' },
    { en: 'Tula — The Atlanteans', es: 'Tula — Los Atlantes', kind: 'archaeological', dEn: 'Four-meter Toltec warrior statues guarding the temple of the morning star.', dEs: 'Guerreros toltecas de cuatro metros custodiando el templo del lucero del alba.' },
    { en: 'Real del Monte', es: 'Real del Monte', kind: 'city', dEn: 'Cornish-influenced mining town in the pine sierra — birthplace of the paste.', dEs: 'Pueblo minero con herencia cornish en la sierra de pino — cuna del paste.' },
  ],
  'jalisco': [
    { en: 'Puerto Vallarta', es: 'Puerto Vallarta', kind: 'beach', dEn: 'Banderas Bay resort city with a cobblestone old town and a 12-block malecón.', dEs: 'Ciudad-resort en Bahía de Banderas — casco antiguo empedrado y malecón de 12 cuadras.' },
    { en: 'Tequila', es: 'Tequila', kind: 'city', dEn: 'Magical Town where the spirit is born — blue agave fields stretch to the horizon.', dEs: 'Pueblo Mágico donde nace el destilado — campos de agave azul hasta el horizonte.' },
    { en: 'Guadalajara Historic Center', es: 'Centro Histórico de Guadalajara', kind: 'city', dEn: 'Mariachi\'s birthplace — cathedral, Hospicio Cabañas and Orozco murals.', dEs: 'Cuna del mariachi — catedral, Hospicio Cabañas y murales de Orozco.' },
    { en: 'Tlaquepaque', es: 'Tlaquepaque', kind: 'cultural', dEn: 'Open-air gallery town of high-end Mexican crafts, ceramics and design.', dEs: 'Pueblo galería a cielo abierto — artesanía mexicana, cerámica y diseño.' },
  ],
  'michoacan': [
    { en: 'Morelia Historic Center', es: 'Centro Histórico de Morelia', kind: 'city', dEn: 'UNESCO pink-quarry capital — cathedral, aqueduct and viceregal palaces.', dEs: 'Capital UNESCO de cantera rosa — catedral, acueducto y palacios virreinales.' },
    { en: 'Pátzcuaro Lake & Janitzio Island', es: 'Lago de Pátzcuaro e Isla de Janitzio', kind: 'natural', dEn: 'Sacred Purépecha lake — fishermen\'s mariposa nets and Day of the Dead vigils.', dEs: 'Lago sagrado purépecha — redes mariposa y velación de Día de Muertos.' },
    { en: 'Paricutín Volcano', es: 'Volcán Parícutin', kind: 'natural', dEn: 'A volcano that was born in a cornfield in 1943 — hike to the buried church.', dEs: 'Volcán nacido en una milpa en 1943 — camina hasta la iglesia sepultada.' },
    { en: 'Monarch Butterfly Sanctuaries', es: 'Santuarios de la Mariposa Monarca', kind: 'natural', dEn: 'Where millions of monarchs wintering from Canada cover the oyamel forest in orange.', dEs: 'Donde millones de monarcas viajeras desde Canadá visten el bosque de oyamel.' },
  ],
  'morelos': [
    { en: 'Xochicalco', es: 'Xochicalco', kind: 'archaeological', dEn: 'UNESCO pyramid complex where Maya, Zapotec and central Mexican worlds met.', dEs: 'Conjunto UNESCO donde se cruzaron mayas, zapotecos y mexicas.' },
    { en: 'Tepoztlán', es: 'Tepoztlán', kind: 'city', dEn: 'Magical Town below a sacred cliff temple — pre-Hispanic energy capital.', dEs: 'Pueblo Mágico bajo el templo del Tepozteco — capital de la energía prehispánica.' },
    { en: 'Jardines de México', es: 'Jardines de México', kind: 'cultural', dEn: 'The world\'s largest themed flower park — eight gardens across 51 hectares.', dEs: 'El parque floral temático más grande del mundo — ocho jardines en 51 hectáreas.' },
    { en: 'Cuernavaca', es: 'Cuernavaca', kind: 'city', dEn: 'The city of eternal spring — colonial palaces, Cortés\'s residence and gardens.', dEs: 'Ciudad de la eterna primavera — palacios coloniales, casa de Cortés y jardines.' },
  ],
  'nayarit': [
    { en: 'Riviera Nayarit', es: 'Riviera Nayarit', kind: 'beach', dEn: 'Sayulita, San Pancho and Punta de Mita — surf villages strung along the Pacific.', dEs: 'Sayulita, San Pancho y Punta de Mita — pueblos surferos en el Pacífico.' },
    { en: 'Mexcaltitán Island', es: 'Isla Mexcaltitán', kind: 'cultural', dEn: 'Tiny lagoon island said to be the origin of the Mexica — a miniature Tenochtitlán.', dEs: 'Pequeña isla en laguna, posible origen de los mexicas — Tenochtitlán en miniatura.' },
    { en: 'Marietas Islands National Park', es: 'Parque Nacional Islas Marietas', kind: 'natural', dEn: 'Volcanic archipelago hiding the Hidden Beach inside a collapsed crater.', dEs: 'Archipiélago volcánico que esconde la Playa del Amor dentro de un cráter.' },
  ],
  'nuevo-leon': [
    { en: 'Fundidora Park & Santa Lucía Riverwalk', es: 'Parque Fundidora y Paseo Santa Lucía', kind: 'cultural', dEn: 'Old steel mill reborn as urban park, linked by a 2.5-km canal walk.', dEs: 'Antigua acerera convertida en parque urbano, unida por un canal de 2.5 km.' },
    { en: 'Cumbres de Monterrey — Huasteca Canyon', es: 'Cumbres de Monterrey — Cañón de la Huasteca', kind: 'natural', dEn: 'Dramatic rock walls and Mars-like canyon minutes from the city.', dEs: 'Dramáticas paredes de roca y cañón marciano a minutos de la ciudad.' },
    { en: 'Cerro de la Silla', es: 'Cerro de la Silla', kind: 'natural', dEn: 'Saddle-shaped peak that defines Monterrey\'s skyline.', dEs: 'Pico en forma de silla que define el perfil de Monterrey.' },
    { en: 'Santiago — Cola de Caballo', es: 'Santiago — Cola de Caballo', kind: 'city', dEn: 'Magical Town and 25-meter waterfall in cool pine country.', dEs: 'Pueblo Mágico y cascada de 25 metros en tierra de pino.' },
  ],
  'oaxaca': [
    { en: 'Monte Albán', es: 'Monte Albán', kind: 'archaeological', dEn: 'Zapotec capital built atop a leveled mountain — 2,500 years of architecture.', dEs: 'Capital zapoteca sobre una montaña aplanada — 2,500 años de arquitectura.' },
    { en: 'Hierve el Agua', es: 'Hierve el Agua', kind: 'natural', dEn: 'Mineral waterfalls petrified into stone — natural pools above the valley.', dEs: 'Cascadas minerales petrificadas — pozas naturales sobre el valle.' },
    { en: 'Oaxaca Historic Center', es: 'Centro Histórico de Oaxaca', kind: 'city', dEn: 'UNESCO city of green quarry, seven moles and the loudest folk art in Mexico.', dEs: 'Ciudad UNESCO de cantera verde, siete moles y el arte popular más vibrante.' },
    { en: 'Huatulco & Puerto Escondido', es: 'Playas de Huatulco y Puerto Escondido', kind: 'beach', dEn: 'Nine bays of protected coast and the legendary Mexican Pipeline.', dEs: 'Nueve bahías protegidas y la legendaria Mexican Pipeline.' },
  ],
  'puebla': [
    { en: 'Great Pyramid of Cholula', es: 'Gran Pirámide de Cholula', kind: 'archaeological', dEn: 'The largest pyramid on Earth by volume — a Spanish church now crowns it.', dEs: 'La pirámide más grande del mundo por volumen — coronada por una iglesia.' },
    { en: 'Puebla Historic Center', es: 'Centro Histórico de Puebla', kind: 'city', dEn: 'UNESCO city of Talavera tiles, baroque cathedral and Palafoxiana library.', dEs: 'Ciudad UNESCO de Talavera, catedral barroca y Biblioteca Palafoxiana.' },
    { en: 'Cuetzalan', es: 'Cuetzalan', kind: 'city', dEn: 'Magical Town in the misty sierra — coffee, voladores and stone streets.', dEs: 'Pueblo Mágico en la sierra brumosa — café, voladores y calles de piedra.' },
    { en: 'Zacatlán de las Manzanas', es: 'Zacatlán de las Manzanas', kind: 'city', dEn: 'Apple-growing Magical Town with a basalt canyon and a glass-bottom bridge.', dEs: 'Pueblo Mágico de manzanas, cañón basáltico y puente de cristal.' },
  ],
  'queretaro': [
    { en: 'Peña de Bernal', es: 'Peña de Bernal', kind: 'natural', dEn: 'The world\'s third-largest monolith — 350 meters of granite over a village.', dEs: 'El tercer monolito más grande del mundo — 350 metros de granito.' },
    { en: 'Tequisquiapan', es: 'Tequisquiapan', kind: 'city', dEn: 'Magical Town at the heart of Querétaro\'s vineyards and cheese country.', dEs: 'Pueblo Mágico en el corazón de la ruta del queso y el vino.' },
    { en: 'Sierra Gorda Franciscan Missions', es: 'Misiones Franciscanas de la Sierra Gorda', kind: 'cultural', dEn: 'Five UNESCO baroque-indigenous mission churches deep in the sierra.', dEs: 'Cinco templos UNESCO barroco-indígenas en lo profundo de la sierra.' },
    { en: 'Querétaro Aqueduct', es: 'Acueducto de Querétaro', kind: 'cultural', dEn: 'Eighteenth-century arches walking 1.3 km into the colonial city.', dEs: 'Arquería del siglo XVIII que recorre 1.3 km hacia el centro colonial.' },
  ],
  'quintana-roo': [
    { en: 'Tulum', es: 'Tulum', kind: 'archaeological', dEn: 'Maya cliff-top citadel above a turquoise Caribbean beach.', dEs: 'Ciudadela maya en acantilado sobre una playa caribeña turquesa.' },
    { en: 'Bacalar — Lake of Seven Colors', es: 'Bacalar — Laguna de los Siete Colores', kind: 'natural', dEn: 'Freshwater lagoon banded in every shade of blue and green.', dEs: 'Laguna de agua dulce con franjas de todos los tonos de azul y verde.' },
    { en: 'Cozumel', es: 'Cozumel', kind: 'beach', dEn: 'Caribbean island over the Mesoamerican Reef — world-class diving.', dEs: 'Isla caribeña sobre el Arrecife Mesoamericano — buceo de clase mundial.' },
    { en: 'Xcaret Parks', es: 'Parques Xcaret', kind: 'cultural', dEn: 'Family eco-parks blending Maya history, jungle rivers and Caribbean coast.', dEs: 'Eco-parques familiares que mezclan historia maya, ríos selváticos y costa.' },
  ],
  'san-luis-potosi': [
    { en: 'Las Pozas — Edward James\' Garden', es: 'Las Pozas — Jardín de Edward James', kind: 'cultural', dEn: 'Surrealist concrete architecture rising from a Huasteca jungle.', dEs: 'Arquitectura surrealista de concreto entre la selva huasteca.' },
    { en: 'Sótano de las Golondrinas', es: 'Sótano de las Golondrinas', kind: 'natural', dEn: '376-meter open pit where swift colonies spiral out at dawn.', dEs: 'Sima abierta de 376 metros donde colonias de vencejos espiralan al amanecer.' },
    { en: 'Tamul Waterfall', es: 'Cascada de Tamul', kind: 'natural', dEn: '105-meter blue curtain pouring into the Tampaón Canyon.', dEs: 'Cortina azul de 105 metros que cae al cañón del Tampaón.' },
    { en: 'Real de Catorce', es: 'Real de Catorce', kind: 'city', dEn: 'Ghostly silver Magical Town entered only through a 2.3 km mining tunnel.', dEs: 'Pueblo Mágico fantasma al que solo se entra por un túnel minero de 2.3 km.' },
  ],
  'sinaloa': [
    { en: 'Mazatlán Malecón', es: 'Malecón de Mazatlán', kind: 'city', dEn: 'One of the longest waterfront promenades in the Americas — sunsets over the Pacific.', dEs: 'Uno de los malecones más largos de América — atardeceres sobre el Pacífico.' },
    { en: 'Zona Dorada Beaches', es: 'Playas de la Zona Dorada', kind: 'beach', dEn: 'Long golden beaches and Mazatlán\'s resort heart.', dEs: 'Largas playas doradas y corazón resort de Mazatlán.' },
    { en: 'El Fuerte', es: 'El Fuerte', kind: 'city', dEn: 'Magical Town and main stop on the Chepe railroad — colonial-era riverbank.', dEs: 'Pueblo Mágico y parada principal del Chepe — ribera colonial.' },
    { en: 'Culiacán Historic Center', es: 'Centro Histórico de Culiacán', kind: 'city', dEn: 'Cathedral, botanical garden and the most modern art scene in northwest Mexico.', dEs: 'Catedral, jardín botánico y la escena de arte más moderna del noroeste.' },
  ],
  'sonora': [
    { en: 'El Pinacate Biosphere', es: 'Reserva de la Biósfera El Pinacate', kind: 'natural', dEn: 'UNESCO volcanic desert of giant craters where NASA trained Apollo astronauts.', dEs: 'Desierto volcánico UNESCO donde la NASA entrenó a los astronautas del Apolo.' },
    { en: 'San Carlos Beaches', es: 'Playas de San Carlos', kind: 'beach', dEn: 'Where the Sonoran Desert literally meets the Sea of Cortez.', dEs: 'Donde el desierto sonorense se encuentra literalmente con el Mar de Cortés.' },
    { en: 'Álamos', es: 'Álamos', kind: 'city', dEn: 'Whitewashed Magical Town of restored silver-era mansions and music festivals.', dEs: 'Pueblo Mágico blanco — mansiones plateras restauradas y festivales de música.' },
    { en: 'Bahía de Kino', es: 'Bahía de Kino', kind: 'beach', dEn: 'Quiet Pacific bay and ancestral home of the Comcaac (Seri) people.', dEs: 'Bahía tranquila del Pacífico y casa ancestral del pueblo Comcaac (Seri).' },
  ],
  'tabasco': [
    { en: 'La Venta Park-Museum', es: 'Parque Museo La Venta', kind: 'museum', dEn: 'Open-air jungle museum hosting the colossal Olmec stone heads.', dEs: 'Museo al aire libre en la selva que alberga las cabezas colosales olmecas.' },
    { en: 'Comalcalco', es: 'Comalcalco', kind: 'archaeological', dEn: 'The only Maya archaeological site built of fired clay bricks.', dEs: 'Única zona arqueológica maya construida de ladrillos de barro cocido.' },
    { en: 'Centla Wetlands Biosphere', es: 'Pantanos de Centla', kind: 'natural', dEn: 'Vast Gulf wetlands of mangroves, herons and crocodiles.', dEs: 'Vastos humedales del Golfo con manglares, garzas y cocodrilos.' },
  ],
  'tamaulipas': [
    { en: 'Playa Miramar', es: 'Playa Miramar', kind: 'beach', dEn: 'Wide family beach on the Gulf — boardwalks, lighthouses and warm shallows.', dEs: 'Amplia playa familiar en el Golfo — paseos, faros y aguas tibias.' },
    { en: 'El Cielo Biosphere Reserve', es: 'Reserva de la Biósfera El Cielo', kind: 'natural', dEn: 'Northernmost cloud forest in the Americas — orchids, bromeliads and parrots.', dEs: 'Bosque de niebla más norteño de América — orquídeas, bromelias y loros.' },
    { en: 'Tula — Magical Town', es: 'Tula — Pueblo Mágico', kind: 'city', dEn: 'Eighteenth-century chapels and balconies above the semi-desert.', dEs: 'Capillas y balcones del siglo XVIII sobre el semidesierto.' },
    { en: 'La Pesca Beaches', es: 'Playas de La Pesca', kind: 'beach', dEn: 'Wild Gulf shoreline where the Soto la Marina river meets the sea.', dEs: 'Costa virgen del Golfo donde el río Soto la Marina encuentra el mar.' },
  ],
  'tlaxcala': [
    { en: 'Nanacamilpa Firefly Sanctuary', es: 'Santuario de las Luciérnagas, Nanacamilpa', kind: 'natural', dEn: 'Pine forest where millions of fireflies light up summer nights.', dEs: 'Bosque de pino donde millones de luciérnagas iluminan las noches de verano.' },
    { en: 'Cacaxtla', es: 'Cacaxtla', kind: 'archaeological', dEn: 'Pre-Hispanic site preserving the most vivid pre-Columbian murals in Mexico.', dEs: 'Sitio prehispánico con los murales precolombinos más vívidos de México.' },
    { en: 'Basílica de Ocotlán', es: 'Basílica de Ocotlán', kind: 'cultural', dEn: 'Two-towered baroque sanctuary — the masterpiece of churrigueresque Tlaxcala.', dEs: 'Santuario barroco de dos torres — obra maestra del churrigueresco tlaxcalteca.' },
    { en: 'Val\'Quirico', es: 'Val\'Quirico', kind: 'cultural', dEn: 'Medieval-Tuscan style village complex — stone, vineyards and restaurants.', dEs: 'Complejo de pueblo medieval-toscano — piedra, viñedos y restaurantes.' },
  ],
  'veracruz': [
    { en: 'Port of Veracruz', es: 'Puerto de Veracruz', kind: 'city', dEn: 'Caribbean aquarium and the San Juan de Ulúa fortress that guarded the New World.', dEs: 'Acuario caribeño y fortaleza de San Juan de Ulúa que custodiaba el Nuevo Mundo.' },
    { en: 'El Tajín', es: 'El Tajín', kind: 'archaeological', dEn: 'Totonac UNESCO city — pyramid of the niches and the Voladores ritual.', dEs: 'Ciudad totonaca UNESCO — Pirámide de los Nichos y ritual de los Voladores.' },
    { en: 'Coatepec', es: 'Coatepec', kind: 'city', dEn: 'Magical Town of mist and the finest coffee farms in the Mexican sierras.', dEs: 'Pueblo Mágico de neblina y las mejores fincas cafeteleras de la sierra.' },
    { en: 'Catemaco', es: 'Catemaco', kind: 'natural', dEn: 'Volcanic crater lake known for shamans, rainforest and wild macaques.', dEs: 'Lago en cráter volcánico — chamanes, selva y macacos en libertad.' },
  ],
  'yucatan': [
    { en: 'Chichén Itzá', es: 'Chichén Itzá', kind: 'archaeological', dEn: 'Wonder of the World — Kukulcán\'s pyramid casts a serpent shadow at equinox.', dEs: 'Maravilla del Mundo — la pirámide de Kukulcán proyecta la serpiente del equinoccio.' },
    { en: 'Mérida — The White City', es: 'Mérida — La Ciudad Blanca', kind: 'city', dEn: 'Henequen-era mansions, marquesitas, and the safest big city in Mexico.', dEs: 'Casonas de la era henequenera, marquesitas y la gran ciudad más segura del país.' },
    { en: 'Izamal — The Yellow Town', es: 'Izamal — El Pueblo Amarillo', kind: 'city', dEn: 'Sun-yellow Magical Town built atop five Maya pyramids.', dEs: 'Pueblo Mágico pintado de amarillo solar sobre cinco pirámides mayas.' },
    { en: 'Celestún', es: 'Celestún', kind: 'natural', dEn: 'Mangrove estuary where thousands of pink flamingos gather to feed.', dEs: 'Estuario de manglar donde miles de flamencos rosados se alimentan.' },
  ],
  'zacatecas': [
    { en: 'Zacatecas Historic Center', es: 'Centro Histórico de Zacatecas', kind: 'city', dEn: 'UNESCO city built entirely of pink quarry stone over a silver vein.', dEs: 'Ciudad UNESCO construida de cantera rosa sobre una veta de plata.' },
    { en: 'Cable Car (Teleférico)', es: 'Teleférico de Zacatecas', kind: 'cultural', dEn: 'Aerial ride between two hilltops over the colonial city.', dEs: 'Recorrido aéreo entre dos cerros sobre la ciudad colonial.' },
    { en: 'El Edén Mine', es: 'Mina El Edén', kind: 'cultural', dEn: 'Colonial silver mine now traveled by underground train — concerts inside.', dEs: 'Mina colonial de plata recorrida en tren subterráneo — conciertos en su interior.' },
    { en: 'La Quemada', es: 'La Quemada', kind: 'archaeological', dEn: 'Fortified pre-Hispanic city on a hill near the southern Chichimec frontier.', dEs: 'Ciudad prehispánica fortificada en un cerro de la antigua frontera chichimeca.' },
  ],
};

// TOURS — { stateSlug: [{ en, es, category, dEn, dEs }] }
const TOURS = {
  'aguascalientes': [
    { en: 'Hidrocálidas Haciendas Tour', es: 'Recorrido por las Haciendas Hidrocálidas', category: 'cultural', dEn: 'Visit colonial haciendas around Aguascalientes with stories of viceregal Mexico.', dEs: 'Visita haciendas coloniales con historias del México virreinal.' },
    { en: 'Local Vineyards Wine Route', es: 'Ruta del Vino en Viñedos Locales', category: 'cultural', dEn: 'Tasting tour through Aguascalientes\' boutique vineyards and cellars.', dEs: 'Cata por los viñedos boutique y bodegas de Aguascalientes.' },
    { en: 'Historic Center Legends Walk', es: 'Recorrido de Leyendas del Centro Histórico', category: 'cultural', dEn: 'Evening guided walk through plazas and chapels, retelling local legends.', dEs: 'Caminata nocturna guiada por plazas y capillas con leyendas locales.' },
  ],
  'baja-california': [
    { en: 'Valle de Guadalupe Wine & Pairing', es: 'Cata de Vino y Maridaje en Valle de Guadalupe', category: 'cultural', dEn: 'Tasting flights paired with regional cuisine across boutique wineries.', dEs: 'Catas con maridaje en vinícolas boutique del Valle de Guadalupe.' },
    { en: 'Ensenada Whale Watching', es: 'Avistamiento de Ballenas en Ensenada', category: 'nature', dEn: 'Boat trip to spot gray whales migrating along the Pacific coast.', dEs: 'Recorrido en lancha para avistar ballenas grises en su migración.' },
    { en: 'Tijuana Urban Food Tour', es: 'Ruta Gastronómica Urbana en Tijuana', category: 'cultural', dEn: 'Eat through Tijuana\'s Baja-Med, street tacos and craft brewery scene.', dEs: 'Recorre Tijuana entre cocina Baja-Med, tacos y cervecería artesanal.' },
  ],
  'baja-california-sur': [
    { en: 'Cabo Pulmo Snorkel & Diving', es: 'Esnórquel y Buceo en Cabo Pulmo', category: 'snorkeling', dEn: 'Dive the only hard-coral reef in the Sea of Cortez.', dEs: 'Bucea el único arrecife de coral duro del Mar de Cortés.' },
    { en: 'Whale Shark Swim in La Paz Bay', es: 'Nado con Tiburón Ballena en Bahía de La Paz', category: 'snorkeling', dEn: 'Snorkel beside whale sharks in the calm waters of La Paz.', dEs: 'Esnórquel junto a tiburones ballena en las aguas calmas de La Paz.' },
    { en: 'Gray Whale Watching at San Carlos', es: 'Avistamiento de Ballena Gris en San Carlos', category: 'nature', dEn: 'Witness gray whale mothers and calves in the lagoons of Magdalena Bay.', dEs: 'Atestigua a madres y crías de ballena gris en las lagunas de Bahía Magdalena.' },
  ],
  'campeche': [
    { en: 'Calakmul Photo Safari', es: 'Safari Fotográfico en Calakmul', category: 'archaeological', dEn: 'Deep-jungle expedition to the towering pyramids of Calakmul.', dEs: 'Expedición a la selva profunda hasta las altas pirámides de Calakmul.' },
    { en: 'Night Walk on the Walls of Campeche', es: 'Caminata Nocturna por las Murallas de Campeche', category: 'cultural', dEn: 'Guided night walk along Campeche\'s bastions and seaside ramparts.', dEs: 'Caminata guiada nocturna por los baluartes y murallas costeras de Campeche.' },
    { en: 'Isla de Aguada Dolphin Boat Tour', es: 'Paseo en Lancha con Delfines en Isla de Aguada', category: 'nature', dEn: 'Boat trip across the lagoon to watch dolphins in the wild.', dEs: 'Paseo en lancha por la laguna para ver delfines en libertad.' },
  ],
  'chiapas': [
    { en: 'Sumidero Canyon Boat Ride', es: 'Paseo en Lancha por el Cañón del Sumidero', category: 'nature', dEn: 'River trip beneath kilometer-tall walls with crocodiles and Christmas Tree falls.', dEs: 'Paseo fluvial bajo paredes kilométricas con cocodrilos y cascada Árbol de Navidad.' },
    { en: 'Chamula & Zinacantán Cultural Tour', es: 'Tour Cultural a Chamula y Zinacantán', category: 'cultural', dEn: 'Visit Tzotzil communities, their syncretic church and traditional weavers.', dEs: 'Visita comunidades tzotziles, su iglesia sincrética y tejedoras tradicionales.' },
    { en: 'Lacandon Jungle Expedition', es: 'Expedición a la Selva Lacandona', category: 'adventure', dEn: 'Multi-day trek with Lacandon guides into Maya jungle rivers and ruins.', dEs: 'Expedición de varios días con guías lacandones por ríos y ruinas de la selva maya.' },
  ],
  'chihuahua': [
    { en: 'Chepe Express Train Journey', es: 'Viaje en el Tren Chepe Express', category: 'expedition', dEn: 'Ride one of the world\'s great railroads — Pacific coast to Copper Canyon.', dEs: 'Uno de los grandes ferrocarriles del mundo — del Pacífico a la Barranca del Cobre.' },
    { en: 'Barrancas Adventure Park', es: 'Parque de Aventura Barrancas del Cobre', category: 'adventure', dEn: 'Zipline 2.5 km across the canyon and ride the longest cable car in North America.', dEs: 'Tirolesa de 2.5 km sobre la barranca y el teleférico más largo de Norteamérica.' },
    { en: 'Rarámuri Community Trek', es: 'Caminata con la Comunidad Rarámuri', category: 'cultural', dEn: 'Guided hike with Rarámuri runners through canyons, caves and rock churches.', dEs: 'Caminata guiada con corredores rarámuris por barrancas, cuevas e iglesias rupestres.' },
  ],
  'ciudad-de-mexico': [
    { en: 'Xochimilco Trajinera Ride', es: 'Paseo en Trajinera por Xochimilco', category: 'cultural', dEn: 'Drift through the floating gardens aboard a painted gondola.', dEs: 'Paseo entre chinampas a bordo de una trajinera pintada a mano.' },
    { en: 'Tacos & Markets Food Tour', es: 'Ruta de Tacos y Mercados', category: 'cultural', dEn: 'Eat your way through CDMX\'s legendary markets, tacos and street stalls.', dEs: 'Recorre los mercados, tacos y puestos callejeros legendarios de CDMX.' },
    { en: 'Teotihuacán Day Trip', es: 'Excursión a las Pirámides de Teotihuacán', category: 'archaeological', dEn: 'Guided day excursion to climb the Sun and Moon pyramids.', dEs: 'Excursión guiada de un día para subir las pirámides del Sol y la Luna.' },
  ],
  'coahuila': [
    { en: 'Parras Wine & Sotol Route', es: 'Ruta del Vino y el Sotol en Parras', category: 'cultural', dEn: 'Tasting tour of Casa Madero — the oldest winery in the Americas.', dEs: 'Cata en Casa Madero, la vinícola más antigua de América, y destilerías de sotol.' },
    { en: 'Cuatro Ciénegas Dunes Expedition', es: 'Expedición a las Dunas de Cuatro Ciénegas', category: 'adventure', dEn: 'Hike the gypsum dunes and photograph the crystal pools at sunset.', dEs: 'Camina las dunas de yeso y fotografía las pozas cristalinas al atardecer.' },
    { en: 'Desert Paleontology Tour', es: 'Tour de Paleontología en el Desierto', category: 'nature', dEn: 'Visit dinosaur fossil sites with paleontologists in northern Coahuila.', dEs: 'Visita yacimientos de dinosaurios con paleontólogos en el norte de Coahuila.' },
  ],
  'colima': [
    { en: 'Coffee Route on the Volcano Slopes', es: 'Ruta del Café en las Faldas del Volcán', category: 'cultural', dEn: 'Tour coffee fincas at the base of the Volcán de Fuego with cupping sessions.', dEs: 'Recorre fincas cafetaleras al pie del Volcán de Fuego con catas.' },
    { en: 'Santiago Bay Snorkel Tour', es: 'Tour de Snorkel en Bahía de Santiago', category: 'snorkeling', dEn: 'Boat trip and snorkeling on Manzanillo\'s clearest beaches.', dEs: 'Paseo en lancha y esnórquel en las playas más claras de Manzanillo.' },
    { en: 'Comala Cultural Walk', es: 'Caminata Cultural por Comala', category: 'cultural', dEn: 'Tour the white Magical Town that inspired Juan Rulfo, with ponche and trova.', dEs: 'Recorre el Pueblo Mágico blanco que inspiró a Juan Rulfo, con ponche y trova.' },
  ],
  'durango': [
    { en: 'Mexiquillo ATV Canyon & Falls', es: 'Cuatrimotos en Mexiquillo — Cañones y Cascadas', category: 'adventure', dEn: 'ATV ride through pine forests, granite columns and waterfalls.', dEs: 'Cuatrimotos por bosques de pino, columnas de granito y cascadas.' },
    { en: 'Cinema Tram of Durango', es: 'Tranvía del Cine de Durango', category: 'cultural', dEn: 'Themed tram through the capital, retracing legendary western filming locations.', dEs: 'Tranvía temático por la capital, siguiendo locaciones legendarias del western.' },
    { en: 'Zona del Silencio Astronomy Expedition', es: 'Expedición Astronómica a la Zona del Silencio', category: 'expedition', dEn: 'Overnight expedition under perfectly dark skies and magnetic-field anomalies.', dEs: 'Expedición de una noche bajo cielos perfectamente oscuros y anomalías magnéticas.' },
  ],
  'estado-de-mexico': [
    { en: 'Hot-Air Balloon Over Teotihuacán', es: 'Globo Aerostático sobre Teotihuacán', category: 'adventure', dEn: 'Sunrise balloon flight above the pyramids of the Sun and the Moon.', dEs: 'Vuelo en globo al amanecer sobre las pirámides del Sol y la Luna.' },
    { en: 'Monarch Butterfly Sanctuary', es: 'Avistamiento de Mariposa Monarca', category: 'nature', dEn: 'Winter excursion (Nov–Mar) to the oyamel forests covered in monarchs.', dEs: 'Excursión invernal (nov–mar) a los bosques de oyamel cubiertos de monarcas.' },
    { en: 'Sailing on Valle de Bravo Lake', es: 'Velero o Kayak en el Lago de Valle de Bravo', category: 'adventure', dEn: 'Sail or kayak across the pine-rimmed lake with paragliders overhead.', dEs: 'Navega o rema por el lago rodeado de pinos con parapentes en el cielo.' },
  ],
  'guanajuato': [
    { en: 'Callejoneada with Estudiantinas', es: 'Callejoneada con Estudiantinas', category: 'cultural', dEn: 'Follow troubadours in baroque costume through the city\'s singing alleys.', dEs: 'Sigue a estudiantinas de traje barroco por los callejones cantores de la ciudad.' },
    { en: 'Independence Route in Dolores Hidalgo', es: 'Ruta de la Independencia en Dolores Hidalgo', category: 'cultural', dEn: 'Walk the steps of Hidalgo where Mexico\'s independence was proclaimed.', dEs: 'Camina los pasos de Hidalgo donde se proclamó la independencia de México.' },
    { en: 'San Miguel Boutique Wine Tasting', es: 'Cata en Viñedos Boutique de San Miguel', category: 'cultural', dEn: 'Visit small-batch high-altitude vineyards around San Miguel de Allende.', dEs: 'Visita pequeños viñedos de altura alrededor de San Miguel de Allende.' },
  ],
  'guerrero': [
    { en: 'La Quebrada Cliff Divers Show', es: 'Espectáculo de Clavadistas de La Quebrada', category: 'cultural', dEn: 'Watch acapulqueño divers leap 35 meters into a narrow Pacific gorge.', dEs: 'Mira a los clavadistas acapulqueños saltar 35 metros al Pacífico.' },
    { en: 'Taxco Silver & Architecture Tour', es: 'Tour de Plata y Arquitectura en Taxco', category: 'cultural', dEn: 'Visit silver workshops and climb to the Santa Prisca baroque masterpiece.', dEs: 'Visita talleres plateros y sube a la obra barroca de Santa Prisca.' },
    { en: 'Ixtapa Island Snorkel', es: 'Esnórquel en Isla Ixtapa', category: 'snorkeling', dEn: 'Boat ride and snorkel reefs around the protected Isla Ixtapa.', dEs: 'Paseo en lancha y esnórquel en los arrecifes de Isla Ixtapa.' },
  ],
  'hidalgo': [
    { en: 'Tolantongo Hot Springs & Cliff Pools', es: 'Aguas Termales y Pozas Colgantes de Tolantongo', category: 'nature', dEn: 'Spend a day in thermal river caves and turquoise pools above the canyon.', dEs: 'Día completo en cuevas-río termales y pozas turquesa sobre el cañón.' },
    { en: 'Mining Tour & Paste Tasting in Real del Monte', es: 'Tour Minero y Pastes en Real del Monte', category: 'cultural', dEn: 'Descend into a Cornish silver mine and taste the famous Mexican paste.', dEs: 'Desciende a una mina de plata cornish y degusta los pastes tradicionales.' },
    { en: 'El Chico National Park Trek', es: 'Senderismo en Parque Nacional El Chico', category: 'nature', dEn: 'Hike granite peaks and pine forests of Mexico\'s oldest national park.', dEs: 'Camina picos de granito y bosques de pino del parque nacional más antiguo.' },
  ],
  'jalisco': [
    { en: 'José Cuervo Express to Tequila', es: 'José Cuervo Express a Tequila', category: 'cultural', dEn: 'Train through blue agave fields with tequila tasting and mariachi onboard.', dEs: 'Tren entre campos de agave azul con cata de tequila y mariachi a bordo.' },
    { en: 'Hidden Beaches Boat Ride (Yelapa, Majahuitas)', es: 'Paseo a Playas Escondidas (Yelapa, Majahuitas)', category: 'nature', dEn: 'Boat ride from Vallarta to roadless coves only reachable by sea.', dEs: 'Lancha desde Vallarta a calas sin carretera, solo accesibles por mar.' },
    { en: 'Tlaquepaque Crafts Tour', es: 'Tour de Artesanías en Tlaquepaque', category: 'cultural', dEn: 'Tour ceramic and design ateliers in Mexico\'s open-air gallery town.', dEs: 'Recorre talleres de cerámica y diseño en el pueblo galería.' },
  ],
  'michoacan': [
    { en: 'Day of the Dead in Pátzcuaro & Tzintzuntzan', es: 'Noche de Muertos en Pátzcuaro y Tzintzuntzan', category: 'ceremonial', dEn: 'Cultural tour to the Purépecha vigil on Janitzio Island (Nov 1–2).', dEs: 'Tour cultural a la velación purépecha en la Isla de Janitzio (1–2 de nov).' },
    { en: 'Horseback to the Buried Church of Paricutín', es: 'Caballo a la Iglesia Sepultada por el Parícutin', category: 'adventure', dEn: 'Ride across lava fields to the church engulfed by Paricutín\'s 1943 eruption.', dEs: 'Cabalga sobre campos de lava hasta la iglesia que sepultó el Parícutin en 1943.' },
    { en: 'Tlalpujahua Glass Spheres Workshop', es: 'Esferas de Vidrio Soplado en Tlalpujahua', category: 'cultural', dEn: 'Visit Mexico\'s Christmas-sphere capital and try blowing glass yourself.', dEs: 'Visita la capital mundial de la esfera y prueba soplar vidrio tú mismo.' },
  ],
  'morelos': [
    { en: 'Tepozteco Climb & Sacred Cave', es: 'Subida al Tepozteco y Cueva Sagrada', category: 'adventure', dEn: 'Hike to the cliff temple of the Aztec god of pulque, with valley views.', dEs: 'Subida al templo del dios del pulque, con vistas al valle.' },
    { en: 'Botanical Tour at Jardines de México', es: 'Tour Botánico en Jardines de México', category: 'nature', dEn: 'Visit eight themed gardens — the world\'s largest floral park.', dEs: 'Recorre ocho jardines temáticos — el parque floral más grande del mundo.' },
    { en: 'Amacuzac River Rafting', es: 'Rafting en el Río Amacuzac', category: 'adventure', dEn: 'Class II–III rafting through subtropical canyons close to the capital.', dEs: 'Rafting clase II–III por cañones subtropicales cerca de la capital.' },
  ],
  'nayarit': [
    { en: 'Marietas Hidden Beach Boat Tour', es: 'Lancha a la Playa Escondida de las Marietas', category: 'nature', dEn: 'Boat trip and swim into the famous Hidden Beach inside a volcanic crater.', dEs: 'Lancha y nado hacia la Playa Escondida dentro de un cráter volcánico.' },
    { en: 'Sayulita Surf Lessons', es: 'Clases de Surf en Sayulita', category: 'adventure', dEn: 'Learn to surf with local instructors on Sayulita\'s gentle Pacific waves.', dEs: 'Aprende a surfear con instructores locales en las olas suaves de Sayulita.' },
    { en: 'Wixárika (Huichol) Community Visit', es: 'Visita a Comunidades Wixárika (Huichol)', category: 'cultural', dEn: 'Cultural visit to Huichol artisans — beadwork, yarn paintings and ancestral stories.', dEs: 'Visita cultural a artesanos huicholes — chaquira, cuadros de estambre y relatos ancestrales.' },
  ],
  'nuevo-leon': [
    { en: 'Santa Lucía Canal Boat Ride', es: 'Paseo por el Canal de Santa Lucía', category: 'cultural', dEn: 'Glide 2.5 km through downtown Monterrey on the longest urban canal in Mexico.', dEs: 'Navega 2.5 km por el centro de Monterrey en el canal urbano más largo del país.' },
    { en: 'Matacanes Canyoneering', es: 'Cañonismo en Matacanes', category: 'adventure', dEn: 'Full-day canyoneering with waterfalls, jumps and underwater tunnels.', dEs: 'Día completo de cañonismo con cascadas, saltos y túneles bajo agua.' },
    { en: 'Cabrito & Steakhouse Food Tour', es: 'Ruta del Cabrito y Cortes de Carne', category: 'cultural', dEn: 'Tour the regiomontano food capital — wood-fired cabrito and prime cuts.', dEs: 'Recorre la capital gastronómica regia — cabrito al pastor y cortes prime.' },
  ],
  'oaxaca': [
    { en: 'Mezcal Route in Matatlán', es: 'Ruta del Mezcal en Santiago Matatlán', category: 'cultural', dEn: 'Tour traditional palenques in the world capital of mezcal.', dEs: 'Recorre palenques tradicionales en la capital mundial del mezcal.' },
    { en: 'Oaxacan Cooking Class & Markets', es: 'Clase de Cocina Oaxaqueña y Mercados', category: 'cultural', dEn: 'Market shopping and a hands-on class in moles, tlayudas and chapulines.', dEs: 'Compras en mercado y clase práctica de moles, tlayudas y chapulines.' },
    { en: 'Whale & Dolphin Watching at Puerto Escondido', es: 'Avistamiento de Ballenas y Delfines en Puerto Escondido', category: 'nature', dEn: 'Early-morning Pacific boat trip among migrating whales and dolphins.', dEs: 'Paseo matutino en el Pacífico entre ballenas y delfines en migración.' },
  ],
  'puebla': [
    { en: 'Mole Poblano & Chiles en Nogada Food Tour', es: 'Ruta del Mole Poblano y Chiles en Nogada', category: 'cultural', dEn: 'Eat through Puebla\'s most iconic dishes with local chefs.', dEs: 'Recorre los platillos más icónicos de Puebla con chefs locales.' },
    { en: 'Cholula Pyramid Tunnels Tour', es: 'Túneles de la Pirámide de Cholula', category: 'archaeological', dEn: 'Explore the largest pyramid on Earth from inside — over 8 km of tunnels.', dEs: 'Explora desde adentro la pirámide más grande del mundo — 8 km de túneles.' },
    { en: 'Cuetzalan Waterfalls & Mist Trek', es: 'Cascadas y Neblina en Cuetzalan', category: 'nature', dEn: 'Hike misty sierra trails to hidden waterfalls and limestone caves.', dEs: 'Senderea la sierra brumosa hacia cascadas escondidas y cuevas calcáreas.' },
  ],
  'queretaro': [
    { en: 'Peña de Bernal Climb', es: 'Escalada en la Peña de Bernal', category: 'adventure', dEn: 'Guided trek and via ferrata up the third-largest monolith on Earth.', dEs: 'Caminata guiada y vía ferrata por el tercer monolito más grande.' },
    { en: 'Cheese & Wine Route Tequisquiapan', es: 'Ruta del Queso y el Vino en Tequisquiapan', category: 'cultural', dEn: 'Tasting trail through Mexico\'s most acclaimed cheese and wine country.', dEs: 'Ruta de catas por la región más reconocida del queso y vino mexicano.' },
    { en: 'Sierra Gorda Ecotourism Expedition', es: 'Expedición a la Sierra Gorda', category: 'expedition', dEn: '3-day expedition through UNESCO missions, canyons and cloud forests.', dEs: 'Expedición de 3 días por misiones UNESCO, cañones y bosques de niebla.' },
  ],
  'quintana-roo': [
    { en: 'Maya Reef Diving in Cozumel', es: 'Buceo en el Gran Arrecife Maya, Cozumel', category: 'snorkeling', dEn: 'Dive the second-largest barrier reef on the planet.', dEs: 'Bucea el segundo arrecife más grande del planeta.' },
    { en: 'Sacred Cenote Swim', es: 'Nado en Cenotes Sagrados', category: 'cenotes', dEn: 'Explore three cenotes — open-air, semi-open and cathedral cave.', dEs: 'Explora tres cenotes — abierto, semiabierto y de catedral.' },
    { en: 'Akumal Sea Turtle Snorkel', es: 'Nado con Tortugas en Akumal', category: 'snorkeling', dEn: 'Swim with green sea turtles in their seagrass feeding bay.', dEs: 'Nada con tortugas verdes en su bahía de alimentación.' },
  ],
  'san-luis-potosi': [
    { en: 'Tampaón River Rafting to Tamul', es: 'Rafting del Río Tampaón a Tamul', category: 'adventure', dEn: 'Paddle through the Tampaón gorge to the foot of the 105-meter waterfall.', dEs: 'Rema por el cañón del Tampaón hasta el pie de la cascada de 105 metros.' },
    { en: 'Micos Waterfall Cliff Jumping', es: 'Saltos de Cascada en Micos', category: 'adventure', dEn: 'Seven-step cascade with guided jumps from 1 to 12 meters.', dEs: 'Cascada de siete saltos guiados de 1 a 12 metros.' },
    { en: 'Ogarrio Tunnel & Willys in Real de Catorce', es: 'Túnel de Ogarrio y Camionetas Willys', category: 'cultural', dEn: 'Cross the historic mine tunnel and ride open Willys jeeps to ghost-town ruins.', dEs: 'Cruza el túnel minero y sube a camionetas Willys hacia ruinas fantasma.' },
  ],
  'sinaloa': [
    { en: 'Mazatlán Pulmonía Ride', es: 'Paseo en Pulmonía por Mazatlán', category: 'cultural', dEn: 'Open-air mini-vehicle ride along the malecón with sea breeze and banda music.', dEs: 'Paseo en pulmonía descapotable por el malecón con brisa y banda.' },
    { en: 'Isla de la Piedra Birdwatching', es: 'Avistamiento de Aves en Isla de la Piedra', category: 'nature', dEn: 'Mangrove boat trip to spot herons, frigates and migratory shorebirds.', dEs: 'Lancha por manglar para avistar garzas, fragatas y aves migratorias.' },
    { en: 'International Sport Fishing', es: 'Pesca Deportiva Internacional', category: 'adventure', dEn: 'Deep-sea sport fishing for marlin, sailfish and dorado off Mazatlán.', dEs: 'Pesca deportiva de altura para marlín, pez vela y dorado en Mazatlán.' },
  ],
  'sonora': [
    { en: 'El Pinacate Crater Expedition', es: 'Expedición a los Cráteres de El Pinacate', category: 'expedition', dEn: 'Guided 4x4 expedition through giant maars, lava fields and sand dunes.', dEs: 'Expedición guiada 4x4 entre maars gigantes, lavas y dunas.' },
    { en: 'San Carlos Kayak & Snorkel', es: 'Kayak y Snorkel en San Carlos', category: 'snorkeling', dEn: 'Paddle to hidden coves and snorkel sea-lion colonies in the Cortez.', dEs: 'Rema a calas escondidas y haz esnórquel con lobos marinos en el Cortés.' },
    { en: 'Álamos Colonial Heritage Walk', es: 'Caminata Histórica Colonial por Álamos', category: 'cultural', dEn: 'Tour the restored silver-era mansions and patios of this Magical Town.', dEs: 'Recorre las casonas plateras restauradas y patios de este Pueblo Mágico.' },
  ],
  'tabasco': [
    { en: 'Chocolate & Cacao Tour at Comalcalco', es: 'Tour del Chocolate y Cacao en Comalcalco', category: 'cultural', dEn: 'Visit working cacao haciendas and craft your own chocolate from the bean.', dEs: 'Visita haciendas cacaoteras activas y elabora tu propio chocolate desde el grano.' },
    { en: 'Centla Wetlands Wildlife Boat Tour', es: 'Lancha en los Pantanos de Centla', category: 'nature', dEn: 'Boat through mangroves spotting crocodiles, herons and howler monkeys.', dEs: 'Lancha por manglar avistando cocodrilos, garzas y monos aulladores.' },
  ],
  'tamaulipas': [
    { en: 'El Cielo Cloud Forest Trek', es: 'Senderismo en Bosque de Niebla El Cielo', category: 'nature', dEn: 'Multi-day trek through the northernmost cloud forest in the Americas.', dEs: 'Caminata de varios días por el bosque de niebla más norteño de América.' },
    { en: 'Vicente Guerrero Reservoir Kayak & Fishing', es: 'Kayak y Pesca en Presa Vicente Guerrero', category: 'adventure', dEn: 'Paddle and bass-fish on one of Mexico\'s largest reservoirs.', dEs: 'Rema y pesca lobina en una de las presas más grandes de México.' },
    { en: 'Playa Miramar Family Day', es: 'Día Familiar en Playa Miramar', category: 'nature', dEn: 'Beach day with boardwalk activities, lighthouse and Gulf seafood.', dEs: 'Día de playa con actividades en malecón, faro y mariscos del Golfo.' },
  ],
  'tlaxcala': [
    { en: 'Firefly Night Watching', es: 'Avistamiento Nocturno de Luciérnagas', category: 'nature', dEn: 'Summer-night tour (Jun–Aug) into the pine forest of millions of fireflies.', dEs: 'Tour de noche en verano (jun–ago) al bosque de pino con millones de luciérnagas.' },
    { en: 'Pulque Route through Haciendas', es: 'Ruta del Pulque por Haciendas Pulqueras', category: 'cultural', dEn: 'Tour active maguey haciendas and taste fresh pulque straight from the tinacal.', dEs: 'Recorre haciendas pulqueras activas y prueba pulque fresco del tinacal.' },
    { en: 'Val\'Quirico Photo Walk', es: 'Caminata Fotográfica por Val\'Quirico', category: 'cultural', dEn: 'Explore the medieval-style stone village — vineyards, plazas and restaurants.', dEs: 'Explora el pueblo medieval de piedra — viñedos, plazas y restaurantes.' },
  ],
  'veracruz': [
    { en: 'Jalcomulco White-Water Rafting', es: 'Rafting en Jalcomulco', category: 'adventure', dEn: 'World-class class III–IV rafting on the Pescados-Antigua river system.', dEs: 'Rafting clase III–IV de talla mundial en el sistema Pescados-Antigua.' },
    { en: 'Coatepec Coffee Route', es: 'Ruta del Café en Coatepec', category: 'cultural', dEn: 'Tour the misty fincas of central Veracruz with tastings and processing tours.', dEs: 'Recorre fincas brumosas del Veracruz central con catas y beneficios.' },
    { en: 'Catemaco Lake & Tuxtlas Reserve', es: 'Lago de Catemaco y Los Tuxtlas', category: 'nature', dEn: 'Boat the volcanic lake to monkey islands and the rainforest biosphere.', dEs: 'Lancha por el lago volcánico hasta islas de monos y la reserva tropical.' },
  ],
  'yucatan': [
    { en: 'Chichén Itzá + Ik Kil Cenote Day', es: 'Día Completo Chichén Itzá + Cenote Ik Kil', category: 'archaeological', dEn: 'Guided visit to the Wonder of the World and a swim in a vine-draped cenote.', dEs: 'Visita guiada a la Maravilla del Mundo y nado en un cenote cubierto de raíces.' },
    { en: 'Celestún Pink Flamingo Boat Tour', es: 'Lancha de Flamencos Rosados en Celestún', category: 'nature', dEn: 'Mangrove boat trip to watch thousands of flamingos and crystal cenotes.', dEs: 'Lancha por manglar para ver miles de flamencos y cenotes cristalinos.' },
    { en: 'Mérida Mansions & Yucatecan Food', es: 'Casonas de Mérida y Cocina Yucateca', category: 'cultural', dEn: 'Walk Paseo de Montejo henequen mansions and taste cochinita and panuchos.', dEs: 'Camina por las casonas henequeneras del Paseo de Montejo entre cochinita y panuchos.' },
  ],
  'zacatecas': [
    { en: 'Underground Train in El Edén Mine', es: 'Tren Subterráneo en Mina El Edén', category: 'cultural', dEn: 'Ride the rail deep into a colonial silver mine, with concerts inside.', dEs: 'Tren al fondo de una mina colonial de plata, con conciertos en su interior.' },
    { en: 'Colonial Legends Night Tour', es: 'Tour Nocturno de Leyendas Coloniales', category: 'cultural', dEn: 'Walk Zacatecas\' pink-stone alleys with guides retelling colonial ghost tales.', dEs: 'Recorre los callejones de cantera rosa con guías que narran leyendas coloniales.' },
    { en: 'Zacatecana Callejoneada with Mezcal', es: 'Callejoneada Zacatecana con Mezcal', category: 'cultural', dEn: 'Walk-and-drink street parade with tambora band and mezcal in a clay cup.', dEs: 'Desfile callejero con tambora y mezcal en jarrito de barro.' },
  ],
};

function buildAttraction(stateSlug, item, index) {
  const slug = slugify(item.en);
  return {
    _type: 'attraction',
    _id: `attraction-${stateSlug}-${slug}`,
    name: { en: item.en, es: item.es },
    slug: { _type: 'slug', current: slug },
    state: { _type: 'reference', _ref: `state-${stateSlug}` },
    kind: item.kind,
    shortDescription: { en: item.dEn, es: item.dEs },
    order: index + 1,
    featured: false,
  };
}

function buildTour(stateSlug, item, index) {
  const slug = slugify(item.en);
  return {
    _type: 'tour',
    _id: `tour-${stateSlug}-${slug}`,
    title: { en: item.en, es: item.es },
    slug: { _type: 'slug', current: slug },
    state: { _type: 'reference', _ref: `state-${stateSlug}` },
    category: item.category,
    shortDescription: { en: item.dEn, es: item.dEs },
    order: index + 1,
    featured: false,
  };
}

// Legacy Quintana Roo docs created with random UUIDs (pre-seed era).
// Deleted at the start of the run so deterministic-ID seeds don't co-exist as duplicates.
const LEGACY_IDS = [
  '41400fca-0926-4857-a7f9-4be7f1a9a2ad', // state — Quintana Roo
  '18deab3f-c7be-4578-b0de-ab3ac8af20cc',
  '29b6e7e1-786f-4ec9-b593-d612837d4cfe',
  '30227d06-edf9-4270-9588-adeedcc728cf',
  '6e488de4-a434-467d-bb4e-919313cf4758',
  '8c9b34e7-7b63-4b56-b8ef-4e72718d9899',
  '2815851f-a0b2-41d4-bbc5-a7c075837798',
  '29ac6acc-4c6b-4c97-9ca3-e30555bc71f6',
  '354d0f6d-a000-4b47-8812-fa6512433a1f',
  '5012b4e0-3ac4-456c-88e8-ffb599535d96',
  '56e6934b-3549-42ae-b217-b621d8bb5d00',
  '5a00f4df-496b-45f9-a203-542763ad83e6',
  '5aa0162d-9188-482a-b783-8e4503c1d43b',
  '5fb28ae6-121d-4d89-98ab-f9e5c87295cf',
  '6fd5eca6-5592-4ebc-a116-544ccdb8fa10',
  '901fbbe7-e0eb-4def-b0d8-3901dae25e5b',
  'b914ed55-0f9d-487c-bfb7-a0f6a3d082c4',
  'd9580fbe-0196-4f5c-8ec3-e57ae83c54c3',
  'eb5d5fb4-14c1-4b4b-bf19-2a3da272469d',
  'f83a508c-b98c-4b99-b207-d4238614b041',
  'fb886917-b3b8-46ec-80db-ab87cf811ad5',
];

async function deleteLegacy() {
  console.log(`Removing ${LEGACY_IDS.length} legacy Quintana Roo documents...`);
  const tx = client.transaction();
  LEGACY_IDS.forEach((id) => {
    tx.delete(id);
    tx.delete(`drafts.${id}`);
  });
  try {
    await tx.commit({ visibility: 'async' });
    console.log('  ✓ Legacy docs removed\n');
  } catch (err) {
    console.warn(`  ⚠ Legacy cleanup failed (ok if already deleted): ${err.message}\n`);
  }
}

async function run() {
  await deleteLegacy();

  const tx = client.transaction();
  let attractionCount = 0;
  let tourCount = 0;

  for (const [stateSlug, items] of Object.entries(ATTRACTIONS)) {
    items.forEach((item, i) => {
      tx.createOrReplace(buildAttraction(stateSlug, item, i));
      attractionCount++;
    });
  }

  for (const [stateSlug, items] of Object.entries(TOURS)) {
    items.forEach((item, i) => {
      tx.createOrReplace(buildTour(stateSlug, item, i));
      tourCount++;
    });
  }

  console.log(`Seeding ${attractionCount} attractions and ${tourCount} tours...\n`);

  try {
    await tx.commit();
    console.log(`✓ Successfully seeded ${attractionCount} attractions and ${tourCount} tours`);
    console.log('  Note: heroImage is empty — add images from the Sanity Studio.');
  } catch (err) {
    console.error('✗ Seed failed:', err.message);
    process.exit(1);
  }
}

run();
