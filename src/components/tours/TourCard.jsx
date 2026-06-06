import Image from 'next/image';
import { Link } from '@/i18n/navigation';
import styles from './TourCard.module.css';

export default function TourCard({ tour }) {
  return (
    <Link href={`/tours/${tour.slug}`} className={styles.card}>
      <div className={styles.media}>
        {tour.image?.url && (
          <Image
            src={tour.image.url}
            alt={tour.image.alt || tour.title}
            fill
            sizes="(max-width: 768px) 100vw, 33vw"
            className={styles.image}
          />
        )}
      </div>
      <div className={styles.body}>
        {tour.state?.name && <span className={styles.state}>{tour.state.name}</span>}
        <h3 className={styles.title}>{tour.title}</h3>
        {tour.shortDescription && <p className={styles.desc}>{tour.shortDescription}</p>}
      </div>
    </Link>
  );
}
