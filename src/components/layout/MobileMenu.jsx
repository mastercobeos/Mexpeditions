'use client';

import { useState, useEffect } from 'react';
import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';
import { Menu, X } from 'lucide-react';
import clsx from 'clsx';
import styles from './MobileMenu.module.css';

const LINKS = [
  { href: '/destinations', key: 'destinations' },
  { href: '/tours', key: 'tours' },
  { href: '/attractions', key: 'attractions' },
  { href: '/guides', key: 'guides' },
  { href: '/blog', key: 'blog' },
  { href: '/how-it-works', key: 'howItWorks' },
  { href: '/why-mexpeditions', key: 'whyUs' },
  { href: '/about', key: 'about' },
  { href: '/contact', key: 'contact' },
  { href: '/faq', key: 'faq' },
  { href: '/become-partner', key: 'becomePartner' },
];

export default function MobileMenu() {
  const t = useTranslations('nav');
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  return (
    <>
      <button
        type="button"
        className={styles.toggle}
        aria-label="Open menu"
        aria-expanded={open}
        onClick={() => setOpen(true)}
      >
        <Menu size={22} />
      </button>

      <div className={clsx(styles.overlay, open && styles.open)} aria-hidden={!open}>
        <button
          type="button"
          className={styles.close}
          aria-label="Close menu"
          onClick={() => setOpen(false)}
        >
          <X size={22} />
        </button>
        <nav className={styles.menu} aria-label="Mobile">
          {LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={styles.link}
              onClick={() => setOpen(false)}
            >
              {t(link.key)}
            </Link>
          ))}
        </nav>
      </div>
    </>
  );
}
