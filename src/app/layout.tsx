import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });


export const metadata: Metadata = {
  metadataBase: new URL('https://intent.int.yt'),
  title: 'Intent - Free Subdomains for Non-Profits',
  description: 'Intent provides free subdomains (intent.int.yt, intent.i11.eu, intent.n8.to) for US registered non-profits and developers. High-quality, secure, and open.',
  openGraph: {
    title: 'Intent - Free Subdomains',
    description: 'Get your free subdomain today. Supporting the open web.',
    url: 'https://intent.int.yt',
    siteName: 'Intent',
    locale: 'en_US',
    type: 'website',
  },
  manifest: '/manifest.json',
  twitter: {
    card: 'summary_large_image',
    title: 'Intent',
    description: 'Free subdomains for non-profits.',
  },
};


export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <meta name="theme-color" content="#0a0a0a" />
      </head>
      <body className={inter.className}>{children}</body>
    </html>
  );
}
