'use client';

/**
 * AntdProviders — Client Component
 *
 * Ant Design components (ConfigProvider, Layout, etc.) cannot be used
 * directly in Next.js 14 Server Components (layout.tsx).
 * This wrapper isolates all client-side providers so RootLayout stays
 * a Server Component (needed for Metadata export).
 */

import { ConfigProvider, Layout } from 'antd';
import { AntdRegistry } from '@ant-design/nextjs-registry';
import StoreProvider from '@/store/StoreProvider';
import { LanguageProvider } from '@/i18n/LanguageContext';
import Navigation from '@/components/Navigation';
import themeConfig from '@/theme/themeConfig';

export default function AntdProviders({ children }: { children: React.ReactNode }) {
  return (
    <AntdRegistry>
      <ConfigProvider theme={themeConfig}>
        <StoreProvider>
          <LanguageProvider>
            <Layout style={{ minHeight: '100vh', background: '#F8FAFC' }}>
              <Navigation />
              <Layout.Content
                style={{
                  padding: '32px 24px',
                  maxWidth: 1200,
                  margin: '0 auto',
                  width: '100%',
                }}
              >
                {children}
              </Layout.Content>
            </Layout>
          </LanguageProvider>
        </StoreProvider>
      </ConfigProvider>
    </AntdRegistry>
  );
}
