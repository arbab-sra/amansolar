import type { Metadata, Viewport } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import JsonLd from '@/components/JsonLd';

const inter = Inter({ subsets: ['latin'], display: 'swap' });

export const viewport: Viewport = {
  themeColor: '#04060f',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  metadataBase: new URL('https://amansolar.in'),
  title: {
    default: 'Aman Solar Energy — Integrated Solar Roof & Power Solutions India',
    template: '%s | Aman Solar Energy',
  },
  description:
    "Aman Solar Energy is India's premier integrated solar roofing (BIPV) system manufacturer. Replaces conventional roofs while generating 30-40% more solar electricity. 250 km/h cyclone wind rated, Class A fire rated, PM Surya Ghar subsidy partner. Call +91 7011709118.",
  keywords: [
    'Aman Solar Energy',
    'Aman Solar',
    'integrated solar roof',
    'solar roof India',
    'BIPV solar tiles',
    'industrial rooftop solar',
    'PM Surya Ghar solar subsidy',
    'solar vendor India',
    '2KW solar subsidy',
    '3KW solar subsidy',
    '5KW solar price',
    'cyclone proof solar roof',
    'solar installer Delhi',
    'solar installer Gujarat',
    'solar installer UP',
  ],
  authors: [{ name: 'Aman Solar Energy', url: 'https://amansolar.in' }],
  creator: 'Aman Solar Energy Pvt Ltd',
  publisher: 'Aman Solar Energy Pvt Ltd',
  category: 'Solar Energy & Renewable Power',
  formatDetection: {
    telephone: true,
    address: true,
    email: true,
  },
  alternates: {
    canonical: 'https://amansolar.in',
    languages: {
      'en-IN': 'https://amansolar.in',
      'hi-IN': 'https://amansolar.in',
    },
  },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: 'https://amansolar.in',
    title: 'Aman Solar Energy — Integrated Solar Roof & Power Solutions India',
    description:
      'India premier integrated solar roofing system. Replaces conventional roof sheets while generating 30-40% more solar power. Pays back in ~2.5 years. Call +91 7011709118.',
    siteName: 'Aman Solar Energy',
    images: [
      {
        url: '/images/hero-roof.jpg',
        width: 1200,
        height: 630,
        alt: 'Aman Solar Energy Integrated Solar Roof System',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Aman Solar Energy — Integrated Solar Roof & Power Solutions',
    description:
      'India premier integrated solar roofing system. Replaces conventional roof sheets while generating 30-40% more solar power. Call +91 7011709118.',
    images: ['/images/hero-roof.jpg'],
    creator: '@amansolarenergy',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  other: {
    'geo.region': 'IN-DL',
    'geo.placename': 'New Delhi, India',
    'geo.position': '28.6139;77.2090',
    'ICBM': '28.6139, 77.2090',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth" data-theme="dark">
      <head>
        <JsonLd />
      </head>
      <body className={`${inter.className} bg-[#04060f] text-slate-100 antialiased`}>
        {children}
      </body>
    </html>
  );
}
