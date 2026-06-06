import { getTranslations } from 'next-intl/server';
import Button from '@/components/ui/Button';
import Container from '@/components/ui/Container';
import styles from './HeroSection.module.css';

export default async function HeroSection() {
  const t = await getTranslations('home');

  return (
    <section className={styles.hero}>
      <Container className={styles.inner}>
        <span className={styles.eyebrow}>{t('heroEyebrow')}</span>
        <h1 className={styles.title}>{t('heroTitle')}</h1>
        <p className={styles.subtitle}>{t('heroSubtitle')}</p>
        <div className={styles.actions}>
          <Button href="/destinations" variant="primary" size="lg">
            {t('heroCta')}
          </Button>
        </div>
      </Container>
    </section>
  );
}
