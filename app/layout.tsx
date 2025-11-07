import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Palmist Vision ? Discover Your Future Through Your Palms',
  description: 'Submit your details and receive a personalized palm reading report within 24 hours.',
  icons: [{ rel: 'icon', url: '/favicon.ico' }],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen">
        {children}
      </body>
    </html>
  );
}
