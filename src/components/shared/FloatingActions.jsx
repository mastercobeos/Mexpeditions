import { getTranslations } from 'next-intl/server';
import { MessageCircle } from 'lucide-react';
import styles from './FloatingActions.module.css';

export default async function FloatingActions() {
  const t = await getTranslations('contact');
  const whatsappNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '';
  const whatsappHref = whatsappNumber
    ? `https://wa.me/${whatsappNumber.replace(/[^0-9]/g, '')}`
    : null;

  if (!whatsappHref) return null;

  return (
    <a
      href={whatsappHref}
      target="_blank"
      rel="noopener noreferrer"
      className={styles.whatsapp}
      aria-label={t('whatsapp')}
    >
      <MessageCircle size={24} strokeWidth={2} />
      <span className={styles.label}>{t('whatsapp')}</span>
    </a>
  );
}
