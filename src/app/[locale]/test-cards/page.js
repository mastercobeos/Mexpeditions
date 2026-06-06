import { setRequestLocale } from 'next-intl/server';
import { client } from '@/sanity/lib/client';
import { allStatesQuery } from '@/lib/sanity/queries';
import Container from '@/components/ui/Container';
import CardVariants from './CardVariants';
import styles from './page.module.css';

export const revalidate = 3600;

export const metadata = {
  title: 'Card interaction lab',
  robots: { index: false, follow: false },
};

const VARIANTS = [
  { id: 'drift',    title: '01 · Drift', desc: 'Deriva horizontal de izquierda a derecha y regreso.' },
  { id: 'pendulum', title: '02 · Pendulum', desc: 'Oscilación angular grande, anclada arriba.' },
  { id: 'orbit',    title: '03 · Orbit', desc: 'Trayectoria circular continua.' },
  { id: 'tumble',   title: '04 · Tumble', desc: 'Rotación completa de 360° infinita.' },
  { id: 'roll',     title: '05 · Roll', desc: 'Rueda — combina traslación horizontal con rotación.' },
  { id: 'wave',     title: '06 · Wave', desc: 'Onda colectiva — cada tarjeta arranca en una fase distinta.' },
  { id: 'spiral',   title: '07 · Spiral', desc: 'Gira 180° mientras pulsa la escala.' },
  { id: 'carousel', title: '08 · Carousel 3D', desc: 'La imagen rota sobre el eje Y como un carrusel.' },
  { id: 'bouncing', title: '09 · Bouncing', desc: 'Rebote vertical con squash al impactar.' },
  { id: 'launch',     title: '10 · Launch (hover)', desc: 'Al hover sale disparada hacia arriba con rotación.' },
  { id: 'zoomHover',  title: '11 · Zoom hover', desc: 'Escala la tarjeta al hover (1 → 1.15).' },
  { id: 'liftHover',  title: '12 · Lift hover', desc: 'Sube 10px con drop shadow al hover.' },
  { id: 'rotateHover',title: '13 · Rotate hover', desc: 'Gira 6° + escala 1.06 al hover (rebote).' },
  { id: 'shake',      title: '14 · Shake', desc: 'Sacudida horizontal rápida infinita.' },
  { id: 'swing',      title: '15 · Swing 3D', desc: 'Oscila ±25° sobre el eje Y como una bandera.' },
  { id: 'heartbeat',  title: '16 · Heartbeat', desc: 'Doble pulso como latido cardiaco.' },
  { id: 'zigzag',     title: '17 · Zigzag', desc: 'Trayectoria rectangular X+Y, recorrido amplio.' },
  { id: 'wiggle',     title: '18 · Wiggle', desc: 'Rotación leve ±3° rápida continua.' },
  { id: 'dropIn',     title: '19 · Drop in', desc: 'Cae desde arriba, se desvanece abajo y se repite.' },
  { id: 'stretch',    title: '20 · Stretch', desc: 'Escala X/Y alterna, efecto rebote gelatina.' },
  { id: 'zoomBR',     title: '21 · Zoom hover → esquina inferior derecha', desc: 'Zoom 1.25× anclado en la esquina inferior derecha (transform-origin: 100% 100%).' },
];

export default async function TestCardsPage({ params }) {
  const { locale } = await params;
  setRequestLocale(locale);

  let states = [];
  try {
    states = await client.fetch(allStatesQuery, { locale });
  } catch {}

  const sample = states.slice(0, 6);

  return (
    <Container>
      <header className={styles.header}>
        <p className={styles.eyebrow}>Internal · Dev</p>
        <h1 className={styles.title}>Card interaction lab</h1>
        <p className={styles.subtitle}>
          10 formas distintas de interactuar con la tarjeta de estado — para evaluar cuál mantener,
          combinar o descartar.
        </p>
      </header>

      {VARIANTS.map((v) => (
        <section key={v.id} className={styles.section}>
          <div className={styles.sectionHead}>
            <h2 className={styles.sectionTitle}>{v.title}</h2>
            <p className={styles.sectionDesc}>{v.desc}</p>
          </div>
          <CardVariants variant={v.id} states={sample} />
        </section>
      ))}
    </Container>
  );
}
