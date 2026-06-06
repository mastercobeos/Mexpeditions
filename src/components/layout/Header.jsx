import { getTranslations } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import LanguageSwitcher from './LanguageSwitcher';
import MobileMenu from './MobileMenu';
import styles from './Header.module.css';

export default async function Header() {
  const t = await getTranslations('nav');

  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <Link href="/" className={styles.brand} aria-label="Mexpeditions">
          Mexpeditions
        </Link>

        <nav className={styles.nav} aria-label="Primary">
          <Link href="/destinations" className={styles.link}>
            {t('destinations')}
          </Link>
          <Link href="/tours" className={styles.link}>
            {t('tours')}
          </Link>
          <Link href="/guides" className={styles.link}>
            {t('guides')}
          </Link>
          <Link href="/blog" className={styles.link}>
            {t('blog')}
          </Link>
          <Link href="/about" className={styles.link}>
            {t('about')}
          </Link>
        </nav>

        <div className={styles.actions}>
          <LanguageSwitcher />
          <MobileMenu />
        </div>
      </div>
    </header>
  );
}
