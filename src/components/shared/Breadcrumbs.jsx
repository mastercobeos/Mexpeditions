import { Link } from '@/i18n/navigation';
import { ChevronRight } from 'lucide-react';
import styles from './Breadcrumbs.module.css';

export default function Breadcrumbs({ items = [] }) {
  if (!items.length) return null;

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.label,
      ...(item.href ? { item: item.href } : {}),
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <nav aria-label="Breadcrumb" className={styles.nav}>
        <ol className={styles.list}>
          {items.map((item, i) => (
            <li key={i} className={styles.item}>
              {item.href ? (
                <Link href={item.href} className={styles.link}>
                  {item.label}
                </Link>
              ) : (
                <span className={styles.current}>{item.label}</span>
              )}
              {i < items.length - 1 && (
                <ChevronRight size={14} className={styles.sep} aria-hidden="true" />
              )}
            </li>
          ))}
        </ol>
      </nav>
    </>
  );
}
