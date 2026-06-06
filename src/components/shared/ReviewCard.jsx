import { Star } from 'lucide-react';
import styles from './ReviewCard.module.css';

export default function ReviewCard({ review }) {
  return (
    <article className={styles.card}>
      <div className={styles.header}>
        <div className={styles.rating} aria-label={`${review.rating} out of 5`}>
          {Array.from({ length: 5 }).map((_, i) => (
            <Star
              key={i}
              size={14}
              fill={i < review.rating ? 'var(--color-accent)' : 'none'}
              stroke="var(--color-accent)"
              strokeWidth={1.5}
            />
          ))}
        </div>
      </div>

      {review.title && <h3 className={styles.title}>{review.title}</h3>}
      {review.body && <p className={styles.body}>{review.body}</p>}

      <footer className={styles.footer}>
        <span className={styles.author}>{review.authorName}</span>
        {review.authorCountry && <span className={styles.country}>{review.authorCountry}</span>}
      </footer>
    </article>
  );
}
