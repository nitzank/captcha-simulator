import type { Metadata, Viewport } from 'next';
import { Alegreya, Azeret_Mono } from 'next/font/google';
import './globals.css';

// The examiner speaks in one typeface, the person who made it in the other.
const machine = Azeret_Mono({ subsets: ['latin'], weight: ['400', '500', '600'], variable: '--font-machine' });
const human = Alegreya({ subsets: ['latin'], weight: ['400', '500'], variable: '--font-human' });

const title = 'CAPTCHA Frontier';
const description = 'Five questions to check that you’re human. About two minutes.';

export const metadata: Metadata = {
  metadataBase: new URL('https://captcha-simulator.vercel.app'),
  title,
  description,
  openGraph: { title, description, url: '/', siteName: title, type: 'website' },
  twitter: { card: 'summary_large_image', title, description },
};

export const viewport: Viewport = { themeColor: '#DCE8E0' };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${machine.variable} ${human.variable}`}>
      <body>{children}</body>
    </html>
  );
}
