import type { Metadata } from 'next';
import { DM_Sans, Great_Vibes } from 'next/font/google';
import clsx from 'clsx';
import './globals.css';
import { ThemeProvider } from '@/sections/ThemeContext';

const dmSans = DM_Sans({ subsets: ['latin'] });
const greatVibes = Great_Vibes({ subsets: ['latin'], weight: '400' });

export const metadata: Metadata = {
  title: 'Light Saas Landing Page',
  description: 'Template created by Frontend Tribe',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={clsx(dmSans.className)}>
      <body className="antialiased bg-white">
        
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
