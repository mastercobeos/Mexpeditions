import { Fraunces, Inter } from 'next/font/google';
import './globals.css';

const fraunces = Fraunces({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-display',
  weight: ['400', '500', '600'],
});

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-sans',
});

export const metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://mexpeditions.com'),
  title: { default: 'Mexpeditions', template: '%s | Mexpeditions' },
  description: 'Authentic tours and expeditions across Mexico — discover ruins, cenotes, beaches, and traditions state by state.',
  icons: { icon: '/favicon.ico' },
};

export const viewport = {
  themeColor: '#1B3A2F',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${fraunces.variable} ${inter.variable}`}>
      <body>{children}</body>
    </html>
  );
}
