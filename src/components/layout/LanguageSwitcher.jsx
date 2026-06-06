'use client';

import { useLocale } from 'next-intl';
import { usePathname, useRouter } from '@/i18n/navigation';
import { useParams } from 'next/navigation';
import clsx from 'clsx';
import styles from './LanguageSwitcher.module.css';

export default function LanguageSwitcher() {
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();
  const params = useParams();

  const switchTo = (next) => {
    if (next === locale) return;
    router.replace({ pathname, params }, { locale: next });
  };

  return (
    <div className={styles.wrap} role="group" aria-label="Language">
      <button
        type="button"
        onClick={() => switchTo('en')}
        className={clsx(styles.btn, locale === 'en' && styles.active)}
        aria-current={locale === 'en'}
      >
        EN
      </button>
      <span className={styles.sep} aria-hidden="true">/</span>
      <button
        type="button"
        onClick={() => switchTo('es')}
        className={clsx(styles.btn, locale === 'es' && styles.active)}
        aria-current={locale === 'es'}
      >
        ES
      </button>
    </div>
  );
}
