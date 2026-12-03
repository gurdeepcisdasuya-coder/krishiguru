import type { Metadata, Viewport } from 'next';
import './globals.css';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { MobileNav } from '@/components/layout/MobileNav';
import { MouseSpotlight } from '@/components/layout/MouseSpotlight';
import { CustomCursor } from '@/components/layout/CustomCursor';

export const metadata: Metadata = {
  title: 'KrishiGuru — Your Digital Farming Companion',
  description: 'Complete digital guide and decision-support system for new and beginning farmers. Crop encyclopedia, plant doctor, smart planner, and learning academy.',
  manifest: '/manifest.json',
  appleWebApp: {
    capable: true,
    statusBarStyle: 'default',
    title: 'KrishiGuru',
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  themeColor: '#2d5016',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col">
        <Header />
        <MouseSpotlight />
        <CustomCursor />
        <main className="flex-1 pb-20 md:pb-0 relative z-10 page-transition">
          {children}
        </main>
        <Footer />
        <MobileNav />
      </body>
    </html>
  );
}