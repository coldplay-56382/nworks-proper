import './globals.css';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import { Plus_Jakarta_Sans } from 'next/font/google';

const inter = Inter({ subsets: ['latin'] });
const plusJakartaSans = Plus_Jakarta_Sans({ subsets: ['latin'], weight: ['600', '700', '800'] });

export const metadata: Metadata = {
  title: 'nWorks - Workforce Management for Australian Security, Cleaning, and Labour-Hire',
  description: 'The workforce app Australian security, cleaning, and labour-hire businesses actually built their operations around',
  icons: {
    icon: '/favicon.ico',
    shortcut: '/favicon.ico',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={inter.className}>
      <body className={plusJakartaSans.className}>{children}</body>
    </html>
  );
}