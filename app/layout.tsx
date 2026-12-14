import type { Metadata } from 'next';
import { Great_Vibes } from 'next/font/google';
import './globals.css';

const coupleFont = Great_Vibes({
  weight: '400',
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-couple',
});

export const metadata: Metadata = {
  title: 'Leanda & Anjo | Wedding Invitation',
  description:
    'Together with their families, Leanda and Anjo invite you to celebrate their wedding.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={coupleFont.variable}>
      <body>{children}</body>
    </html>
  );
}