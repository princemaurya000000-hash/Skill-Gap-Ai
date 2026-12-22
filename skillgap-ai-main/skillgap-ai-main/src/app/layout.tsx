import type { Metadata } from 'next';
import './globals.css';
import { AppProvider } from '@/lib/storage/store';
import { ToastProvider } from '@/components/Toast';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';

export const metadata: Metadata = {
  title: 'SkillGap AI — Discover Your Skill Gap. Build Your Future.',
  description: 'AI-powered career assessment and personalized learning roadmap that shows you what skills you have, what you are missing, and exactly what to learn next.',
  keywords: ['skill gap', 'career assessment', 'learning roadmap', 'AI career coach', 'resume analyzer']
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col bg-slate-50 text-slate-900 font-sans antialiased selection:bg-brand-500 selection:text-white">
        <ToastProvider>
          <AppProvider>
            <Navbar />
            <main className="flex-1">
              {children}
            </main>
            <Footer />
          </AppProvider>
        </ToastProvider>
      </body>
    </html>
  );
}
