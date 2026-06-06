import { getTranslations } from 'next-intl/server';
import Container from '@/components/ui/Container';
import Button from '@/components/ui/Button';
import styles from './WhyUs.module.css';

export default async function WhyUs() {
  const t = await getTranslations('home');
  const tDetail = await getTranslations('whyUs');

  const pillars = [
    { title: tDetail('p1Title'), desc: tDetail('p1Desc') },
    { title: tDetail('p2Title'), desc: tDetail('p2Desc') },
    { title: tDetail('p3Title'), desc: tDetail('p3Desc') },
    { title: tDetail('p4Title'), desc: tDetail('p4Desc') },
  ];

  return (
    <section className={styles.section}>
      <Container>
        <header className={styles.header}>
          <span className={styles.eyebrow}>{t('whyUsEyebrow')}</span>
          <h2 className={styles.title}>{t('whyUsTitle')}</h2>
        </header>

        <div className={styles.grid}>
          {pillars.map((p, i) => (
            <article key={i} className={styles.pillar}>
              <h3 className={styles.pillarTitle}>{p.title}</h3>
              <p className={styles.pillarDesc}>{p.desc}</p>
            </article>
          ))}
        </div>

        <div className={styles.cta}>
          <Button href="/why-mexpeditions" variant="outline" size="md">
            {t('whyUsEyebrow')}
          </Button>
        </div>
      </Container>
    </section>
  );
}
