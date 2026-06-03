import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import './globals.css';
import { Providers } from '@/components/providers';

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000'),
  title: {
    default: 'Arnav Kumar | Software Developer & Flutter Developer',
    template: '%s | Arnav Kumar'
  },
  description:
    'Modern developer portfolio for Arnav Kumar, a Software Developer and Mobile Application Developer focused on Flutter, web applications, and healthcare solutions.',
  keywords: [
    'Arnav Kumar',
    'Software Developer',
    'Flutter Developer',
    'Mobile Application Developer',
    'Portfolio',
    'Next.js',
    'React',
    'Bhubaneswar',
    'Patna'
  ],
  authors: [{ name: 'Arnav Kumar' }],
  creator: 'Arnav Kumar',
  openGraph: {
    title: 'Arnav Kumar | Software Developer & Flutter Developer',
    description:
      'Premium portfolio showcasing mobile apps, web development, experience, and projects built by Arnav Kumar.',
    type: 'website',
    url: '/'
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Arnav Kumar | Software Developer & Flutter Developer',
    description:
      'Premium portfolio showcasing mobile apps, web development, experience, and projects built by Arnav Kumar.'
  }
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
