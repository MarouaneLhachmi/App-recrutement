import { ThemeConfig } from 'antd';

/**
 * AriMayi Recruitment Platform — Ant Design Theme
 * Harmonizes all UI components across the application.
 */
const themeConfig: ThemeConfig = {
  token: {
    // ── Brand Colors ──────────────────────────────────────
    colorPrimary: '#2563EB',        // Main blue
    colorSuccess: '#10B981',        // Emerald green
    colorWarning: '#F59E0B',        // Amber
    colorError: '#EF4444',          // Red
    colorInfo: '#3B82F6',           // Light blue

    // ── Layout ────────────────────────────────────────────
    colorBgBase: '#F8FAFC',
    colorBgContainer: '#FFFFFF',
    colorBgLayout: '#F1F5F9',

    // ── Typography ────────────────────────────────────────
    fontFamily:
      "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
    fontSize: 14,
    colorText: '#1E293B',
    colorTextSecondary: '#64748B',

    // ── Borders & Radius ──────────────────────────────────
    borderRadius: 8,
    borderRadiusLG: 12,
    colorBorder: '#E2E8F0',
    colorBorderSecondary: '#F1F5F9',

    // ── Shadows ───────────────────────────────────────────
    boxShadow:
      '0 1px 3px 0 rgba(0,0,0,.1), 0 1px 2px -1px rgba(0,0,0,.1)',
    boxShadowSecondary:
      '0 4px 6px -1px rgba(0,0,0,.1), 0 2px 4px -2px rgba(0,0,0,.1)',

    // ── Motion ────────────────────────────────────────────
    motionDurationMid: '0.2s',
  },

  components: {
    Button: {
      primaryShadow: '0 2px 8px rgba(37,99,235,0.35)',
      borderRadius: 8,
    },
    Card: {
      borderRadius: 12,
      boxShadow: '0 1px 3px 0 rgba(0,0,0,.08)',
    },
    Table: {
      headerBg: '#F8FAFC',
      borderRadius: 12,
    },
    Form: {
      labelColor: '#374151',
      labelFontSize: 14,
    },
    Input: {
      borderRadius: 8,
    },
    Select: {
      borderRadius: 8,
    },
    Tag: {
      borderRadius: 6,
    },
    Layout: {
      headerBg: '#FFFFFF',
      siderBg: '#FFFFFF',
    },
    Menu: {
      itemBorderRadius: 8,
      activeBarBorderWidth: 0,
    },
  },
};

export default themeConfig;
