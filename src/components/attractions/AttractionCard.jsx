import Image from 'next/image';
import { Link } from '@/i18n/navigation';
import styles from './AttractionCard.module.css';

export default function AttractionCard({ attraction }) {
  return (
    <Link href={`/attractions/${attraction.slug}`} className={styles.card}>
      <div className={styles.media}>
        {attraction.image?.url && (
          <Image
            src={attraction.image.url}
            alt={attraction.image.alt || attraction.name}
            fill
            sizes="(max-width: 768px) 100vw, 33vw"
            className={styles.image}
          />
        )}
      </div>
      <div className={styles.body}>
        {attraction.kind && <span className={styles.kind}>{attraction.kind}</span>}
        <h3 className={styles.name}>{attraction.name}</h3>
        {attraction.shortDescription && <p className={styles.desc}>{attraction.shortDescription}</p>}
      </div>
    </Link>
  );
}
