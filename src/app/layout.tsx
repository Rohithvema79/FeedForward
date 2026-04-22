import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'FeedForward — Every meal saved matters',
  description: 'Connect surplus food with volunteers to feed those who need it most.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-transparent">{children}</body>
    </html>
  );
}
