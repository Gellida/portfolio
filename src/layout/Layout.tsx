import type { ReactNode } from 'react';
import Navbar from './Navbar';
import Footer from './Footer';
import { usePageTracking } from '../hooks/useAnalytics';

interface LayoutProps {
  children: ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  usePageTracking();

  return (
    <div className="min-h-screen flex flex-col bg-neutral-50 text-neutral-900 dark:bg-neutral-950 dark:text-neutral-100 selection:bg-teal-600 selection:text-white">
      <Navbar />
      <main className="flex-grow pt-16">{children}</main>
      <Footer />
    </div>
  );
}
