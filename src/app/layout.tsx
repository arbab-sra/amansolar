import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Aman Solar Energy — Integrated Solar Roof & Power Solutions India',
  description:
    "Aman Solar Energy is India's premier integrated solar roofing system manufacturer. Replaces conventional roofs while generating 30-40% more solar electricity. 250 km/h cyclone wind rated, Class A fire rated, 25-Year Warranty.",
  keywords: [
    'Aman Solar Energy',
    'integrated solar roof',
    'solar roof India',
    'BIPV solar tiles',
    'industrial rooftop solar',
    'PM Surya Ghar solar',
    'solar vendor India',
  ],
  authors: [{ name: 'Aman Solar Energy' }],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth" data-theme="dark">
      <body className={`${inter.className} bg-[#04060f] text-slate-100 antialiased`}>
        {children}
      </body>
    </html>
  );
}
