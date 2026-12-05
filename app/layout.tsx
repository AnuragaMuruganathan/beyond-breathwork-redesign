import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Facilitating Change Through The Breath | Beyond Breathwork',
  description:
    'Beyond Breathwork offers 1:1 breathwork coaching, group programs, retreats, and classes integrating conscious connected breath, pranayama, movement, and meditation for grounded, integrated change.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-AU">
      <body>{children}</body>
    </html>
  );
}
