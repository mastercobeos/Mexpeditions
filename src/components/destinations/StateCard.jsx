import Image from 'next/image';
import { Link } from '@/i18n/navigation';
import styles from './StateCard.module.css';

export default function StateCard({ state }) {
  return (
    <Link href={`/destinations/${state.slug}`} className={styles.card}>
      <div className={styles.media}>
        {state.heroImage?.url && (
          <Image
            src={state.heroImage.url}
            alt={state.heroImage.alt || state.name}
            fill
            sizes="(max-width: 768px) 100vw, 33vw"
            className={styles.image}
          />
        )}
      </div>
      <div className={styles.body}>
        <h3 className={styles.name}>{state.name}</h3>
        {state.tagline && <p className={styles.tagline}>{state.tagline}</p>}
      </div>
    </Link>
  );
}
