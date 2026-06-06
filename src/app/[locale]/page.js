import { getTranslations, setRequestLocale } from 'next-intl/server';
import { client } from '@/sanity/lib/client';
import { allStatesQuery } from '@/lib/sanity/queries';
import HeroSection from '@/components/home/HeroSection';
import StatesGrid from '@/components/home/StatesGrid';
import HowItWorks from '@/components/home/HowItWorks';
import WhyUs from '@/components/home/WhyUs';
import NewsletterSignup from '@/components/shared/NewsletterSignup';

export const revalidate = 3600;

export async function generateMetadata({ params }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'home' });
  return {
    title: t('metaTitle'),
    description: t('metaDescription'),
    openGraph: {
      title: t('metaTitle'),
      description: t('metaDescription'),
      type: 'website',
    },
  };
}

export default async function HomePage({ params }) {
  const { locale } = await params;
  setRequestLocale(locale);

  let states = [];
  try {
    states = await client.fetch(allStatesQuery, { locale });
  } catch {}

  return (
    <>
      <HeroSection />
      <StatesGrid states={states} />
      <HowItWorks />
      <WhyUs />
      <NewsletterSignup />
    </>
  );
}
