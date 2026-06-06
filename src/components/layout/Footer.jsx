import { getTranslations } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import Container from '@/components/ui/Container';
import styles from './Footer.module.css';

export default async function Footer() {
  const tNav = await getTranslations('nav');
  const tFooter = await getTranslations('footer');
  const year = new Date().getFullYear();

  const columns = [
    {
      title: tFooter('exploreTitle'),
      links: [
        { href: '/destinations', label: tNav('destinations') },
        { href: '/tours', label: tNav('tours') },
        { href: '/attractions', label: tNav('attractions') },
        { href: '/guides', label: tNav('guides') },
        { href: '/blog', label: tNav('blog') },
      ],
    },
    {
      title: tFooter('companyTitle'),
      links: [
        { href: '/about', label: tNav('about') },
        { href: '/how-it-works', label: tNav('howItWorks') },
        { href: '/why-mexpeditions', label: tNav('whyUs') },
        { href: '/become-partner', label: tNav('becomePartner') },
      ],
    },
    {
      title: tFooter('supportTitle'),
      links: [
        { href: '/contact', label: tNav('contact') },
        { href: '/faq', label: tNav('faq') },
      ],
    },
    {
      title: tFooter('legalTitle'),
      links: [
        { href: '/cancellation-policy', label: tFooter('cancellation') },
        { href: '/terms', label: tFooter('terms') },
        { href: '/privacy', label: tFooter('privacy') },
      ],
    },
  ];

  return (
    <footer className={styles.footer}>
      <Container className={styles.inner}>
        <div className={styles.brandBlock}>
          <Link href="/" className={styles.brand}>
            Mexpeditions
          </Link>
          <p className={styles.tagline}>{tFooter('tagline')}</p>
        </div>

        <div className={styles.columns}>
          {columns.map((col) => (
            <div key={col.title} className={styles.column}>
              <h2 className={styles.colTitle}>{col.title}</h2>
              <ul className={styles.colList}>
                {col.links.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className={styles.link}>
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className={styles.bottom}>
          <span className={styles.copy}>© {year} Mexpeditions. {tFooter('rights')}</span>
        </div>
      </Container>
    </footer>
  );
}
