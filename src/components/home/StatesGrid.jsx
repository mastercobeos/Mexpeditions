import { getTranslations } from 'next-intl/server';
import Container from '@/components/ui/Container';
import StateCard from '@/components/destinations/StateCard';
import styles from './StatesGrid.module.css';

export default async function StatesGrid({ states = [] }) {
  const t = await getTranslations('home');

  return (
    <section className={styles.section} id="states">
      <Container>
        <header className={styles.header}>
          <span className={styles.eyebrow}>{t('statesEyebrow')}</span>
          <h2 className={styles.title}>{t('statesTitle')}</h2>
          <p className={styles.subtitle}>{t('statesSubtitle')}</p>
        </header>
        {states.length === 0 ? (
          <p className={styles.empty}>{t('statesSubtitle')}</p>
        ) : (
          <div className={styles.grid}>
            {states.map((state) => (
              <StateCard key={state.slug} state={state} />
            ))}
          </div>
        )}
      </Container>
    </section>
  );
}
