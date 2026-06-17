'use client';

import { usePathname, useRouter } from 'next/navigation';
import { Layout, Menu, Select, Typography, Space, Badge } from 'antd';
import {
  UserOutlined,
  TeamOutlined,
  GlobalOutlined,
} from '@ant-design/icons';
import { useLanguage } from '@/i18n/LanguageContext';
import { Language } from '@/i18n/translations';
import { useSelector } from 'react-redux';
import { RootState } from '@/store';

const { Header } = Layout;
const { Text } = Typography;

const LANGUAGES: { value: Language; label: string; flag: string }[] = [
  { value: 'fr', label: 'Français', flag: '🇫🇷' },
  { value: 'en', label: 'English',  flag: '🇬🇧' },
  { value: 'ar', label: 'العربية',  flag: '🇲🇦' },
];

export default function Navigation() {
  const pathname = usePathname();
  const router = useRouter();
  const { t, language, setLanguage } = useLanguage();
  const totalCandidates = useSelector((s: RootState) => s.candidates.list.length);

  const selectedKey = pathname.startsWith('/recruiter') ? 'recruiter' : 'candidate';

  return (
    <Header
      style={{
        position: 'sticky',
        top: 0,
        zIndex: 100,
        background: '#fff',
        borderBottom: '1px solid #E2E8F0',
        padding: '0 24px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        boxShadow: '0 1px 4px rgba(0,0,0,.06)',
      }}
    >
      {/* Brand */}
      <Space>
        <div
          style={{
            width: 32,
            height: 32,
            borderRadius: 8,
            background: 'linear-gradient(135deg, #2563EB, #3B82F6)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <Text style={{ color: '#fff', fontWeight: 700, fontSize: 14 }}>A</Text>
        </div>
        <Text strong style={{ fontSize: 16, color: '#1E293B' }}>
          {t.nav.brand}
        </Text>
      </Space>

      {/* Nav items */}
      <Menu
        mode="horizontal"
        selectedKeys={[selectedKey]}
        style={{ border: 'none', flex: 1, justifyContent: 'center' }}
        items={[
          {
            key: 'candidate',
            icon: <UserOutlined />,
            label: t.nav.candidate,
            onClick: () => router.push('/candidate'),
          },
          {
            key: 'recruiter',
            icon: (
              <Badge count={totalCandidates} size="small" offset={[4, -2]}>
                <TeamOutlined />
              </Badge>
            ),
            label: t.nav.recruiter,
            onClick: () => router.push('/recruiter'),
          },
        ]}
      />

      {/* Language switcher */}
      <Space>
        <GlobalOutlined style={{ color: '#64748B' }} />
        <Select
          value={language}
          onChange={(val) => setLanguage(val as Language)}
          style={{ width: 130 }}
          variant="borderless"
          options={LANGUAGES.map((l) => ({
            value: l.value,
            label: `${l.flag} ${l.label}`,
          }))}
        />
      </Space>
    </Header>
  );
}
