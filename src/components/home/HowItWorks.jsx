import { getTranslations } from 'next-intl/server';
import Container from '@/components/ui/Container';
import Button from '@/components/ui/Button';
import styles from './HowItWorks.module.css';

export default async function HowItWorks() {
  const t = await getTranslations('home');
  const tDetail = await getTranslations('howItWorks');

  const steps = [
    { num: '01', title: tDetail('step1Title'), desc: tDetail('step1Desc') },
    { num: '02', title: tDetail('step2Title'), desc: tDetail('step2Desc') },
    { num: '03', title: tDetail('step3Title'), desc: tDetail('step3Desc') },
  ];

  return (
    <section className={styles.section}>
      <Container>
        <header className={styles.header}>
          <span className={styles.eyebrow}>{t('howItWorksEyebrow')}</span>
          <h2 className={styles.title}>{t('howItWorksTitle')}</h2>
          <p className={styles.subtitle}>{t('howItWorksSubtitle')}</p>
        </header>

        <ol className={styles.grid}>
          {steps.map((step) => (
            <li key={step.num} className={styles.step}>
              <span className={styles.num}>{step.num}</span>
              <h3 className={styles.stepTitle}>{step.title}</h3>
              <p className={styles.stepDesc}>{step.desc}</p>
            </li>
          ))}
        </ol>

        <div className={styles.cta}>
          <Button href="/how-it-works" variant="outline" size="md">
            {t('howItWorksEyebrow')}
          </Button>
        </div>
      </Container>
    </section>
  );
}
