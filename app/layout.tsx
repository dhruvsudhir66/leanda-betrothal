
import type { Metadata, Viewport } from 'next';
import { Great_Vibes } from 'next/font/google';
import './globals.css';

const coupleFont = Great_Vibes({
  weight: '400',
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-couple',
});

// Replace this with the actual deployed betrothal website URL.
const siteUrl =
  'https://la-wedding-invitation.dhruvsudhir123.workers.dev';

const shareImage =
  'https://la-wedding-invitation.dhruvsudhir123.workers.dev/images/og-betrothal-collage.jpg';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),

  title: {
    default: 'Leanda & Anjo | Betrothal Invitation',
    template: '%s | Leanda & Anjo',
  },

  description:
    'Together with their families, Leanda and Anjo joyfully invite you to celebrate their betrothal. Join them for a beautiful beginning filled with love, blessings and cherished moments.',

  applicationName: 'Leanda & Anjo | Betrothal',

  keywords: [
    'Leanda and Anjo',
    'Leanda and Anjo Betrothal',
    'Betrothal Invitation',
    'Christian Betrothal',
    'Kerala Christian Betrothal',
    'Betrothal Celebration',
    'Leanda Anjo Invitation',
  ],

  authors: [
    {
      name: 'Wyvernstack',
      url: 'https://wyvernstack.com',
    },
  ],

  creator: 'Wyvernstack',
  publisher: 'Wyvernstack',

  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: '/',
    siteName: 'Leanda & Anjo',

    title: 'The Betrothal of Leanda & Anjo',

    description:
      'With grateful hearts, Leanda and Anjo invite you to celebrate their betrothal. We would love to have you with us on this special occasion.',

    images: [
      {
        url: shareImage,
        width: 1200,
        height: 630,
        alt: 'The Betrothal of Leanda & Anjo',
        type: 'image/jpeg',
      },
    ],
  },

  twitter: {
    card: 'summary_large_image',
    title: 'The Betrothal of Leanda & Anjo',
    description:
      'You are warmly invited to celebrate the betrothal of Leanda and Anjo.',

    images: [
      {
        url: shareImage,
        alt: 'The Betrothal of Leanda & Anjo',
      },
    ],
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
    },
  },

  icons: {
    icon: '/favicon.ico',
    apple: '/apple-icon.png',
  },
};

export const viewport: Viewport = {
  themeColor: '#F8F5EB',
  colorScheme: 'light',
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
