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
  title: 'Divyanshu Upadhyay — Computer Science Engineer',
  description:
    'Portfolio of Divyanshu Upadhyay — B.Tech CSE student specializing in Java, Cloud Computing, and Full-Stack Development. AWS certified with expertise in building intelligent software solutions.',
  keywords: [
    'Divyanshu Upadhyay',
    'Portfolio',
    'Computer Science',
    'Java Developer',
    'AWS Certified',
    'Full Stack Developer',
    'B.Tech CSE',
  ],
  authors: [{ name: 'Divyanshu Upadhyay' }],
  openGraph: {
    title: 'Divyanshu Upadhyay — Computer Science Engineer',
    description:
      'B.Tech CSE student specializing in Java, Cloud Computing, and Full-Stack Development.',
    type: 'website',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Divyanshu Upadhyay — Computer Science Engineer',
    description:
      'B.Tech CSE student specializing in Java, Cloud Computing, and Full-Stack Development.',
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
