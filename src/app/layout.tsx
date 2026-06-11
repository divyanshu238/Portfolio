import type { Metadata } from 'next';
import { Inter, Space_Grotesk, JetBrains_Mono } from 'next/font/google';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-space-grotesk',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Divyanshu Upadhyay — A Journey Through an Engineer\u2019s Mind',
  description:
    'An interactive cinematic experience. Travel through the mind of Divyanshu Upadhyay — from a first spark of curiosity, through forged algorithms and living machines, to the systems that connect them.',
  keywords: [
    'Divyanshu Upadhyay',
    'Interactive Experience',
    'Computer Science',
    'Software Engineer',
    'Cloud Computing',
    'CodeFixer AI',
    'MoodTunes',
  ],
  authors: [{ name: 'Divyanshu Upadhyay' }],
  openGraph: {
    title: 'Divyanshu Upadhyay — A Journey Through an Engineer\u2019s Mind',
    description:
      'Not a portfolio. An interactive cinematic journey — curiosity, the forge, the machines, the network, the horizon.',
    type: 'website',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Divyanshu Upadhyay — A Journey Through an Engineer\u2019s Mind',
    description:
      'Not a portfolio. An interactive cinematic journey — curiosity, the forge, the machines, the network, the horizon.',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable} antialiased`}
        style={{ fontFamily: 'var(--font-inter), var(--font-sans)' }}
      >
        {children}
      </body>
    </html>
  );
}
