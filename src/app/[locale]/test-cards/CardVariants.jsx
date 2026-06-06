'use client';

import Image from 'next/image';
import clsx from 'clsx';
import { Link } from '@/i18n/navigation';
import styles from './CardVariants.module.css';

export default function CardVariants({ variant, states }) {
  return (
    <div className={styles.grid}>
      {states.map((s, i) => (
        <Variant key={s.slug} variant={variant} state={s} index={i} />
      ))}
    </div>
  );
}

function Variant({ variant, state, index }) {
  const variantClass = styles[variant];
  if (!variantClass) return null;

  const stagger = `${index * 0.35}s`;
  const waveStagger = `${index * -0.5}s`;

  const hoverOnly = ['launch', 'zoomHover', 'liftHover', 'rotateHover', 'zoomBR'];
  const style =
    variant === 'wave' ? { animationDelay: waveStagger } :
    hoverOnly.includes(variant) ? undefined :
    { animationDelay: stagger };

  return (
    <Link
      href={`/destinations/${state.slug}`}
      className={clsx(styles.card, variantClass)}
      style={style}
    >
      <div className={styles.media}>
        {state.heroImage?.url && (
          <Image
            src={state.heroImage.url}
            alt={state.heroImage.alt || state.name}
            fill
            sizes="(max-width: 768px) 50vw, 220px"
            className={styles.image}
          />
        )}
        <div className={styles.body}>
          <h3 className={styles.name}>{state.name}</h3>
          {state.tagline && <p className={styles.tagline}>{state.tagline}</p>}
        </div>
      </div>
    </Link>
  );
}
