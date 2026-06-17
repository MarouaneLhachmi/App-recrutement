import type { Metadata } from 'next';
import AntdProviders from '@/components/AntdProviders';
import './globals.css';

export const metadata: Metadata = {
  title: 'AriMayi Recrutement',
  description: 'Plateforme de recrutement – Candidats & Recruteurs',
};

/**
 * RootLayout — Server Component (no 'use client')
 *
 * Must stay a Server Component so Next.js can export `metadata`.
 * All Ant Design / Redux / Context providers are moved into
 * <AntdProviders> (Client Component) to avoid the RSC bundler error.
 */
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <body>
        <AntdProviders>{children}</AntdProviders>
      </body>
    </html>
  );
}
