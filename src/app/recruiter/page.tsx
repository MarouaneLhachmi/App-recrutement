'use client';

import { useState, useMemo } from 'react';
import { useSelector } from 'react-redux';
import { useRouter } from 'next/navigation';
import {
  Table,
  Input,
  Select,
  Button,
  Tag,
  Typography,
  Space,
  Card,
  Avatar,
  Statistic,
  Row,
  Col,
  Empty,
} from 'antd';
import type { ColumnsType } from 'antd/es/table';
import {
  SearchOutlined,
  EyeOutlined,
  UserOutlined,
  TeamOutlined,
  EnvironmentOutlined,
  TrophyOutlined,
} from '@ant-design/icons';
import { RootState } from '@/store';
import { Candidate } from '@/types/candidate';
import { useLanguage } from '@/i18n/LanguageContext';

const { Title, Text } = Typography;

// ── Color map for experience level ───────────────────────────────────────────
function experienceTag(years: number): { color: string; label: string } {
  if (years <= 1) return { color: 'green', label: 'Junior' };
  if (years <= 4) return { color: 'blue', label: 'Intermédiaire' };
  if (years <= 8) return { color: 'orange', label: 'Senior' };
  return { color: 'red', label: 'Expert' };
}

export default function RecruiterPage() {
  const router = useRouter();
  const { t } = useLanguage();
  const candidates = useSelector((s: RootState) => s.candidates.list);

  const [search, setSearch] = useState('');
  const [filterPosition, setFilterPosition] = useState<string>('');

  // ── Unique positions for filter dropdown ─────────────────────────────────
  const positions = useMemo(() => {
    const set = new Set(candidates.map((c) => c.position));
    return Array.from(set).map((p) => ({ value: p, label: p }));
  }, [candidates]);

  // ── Filtered list ─────────────────────────────────────────────────────────
  const filtered = useMemo(() => {
    return candidates.filter((c) => {
      const q = search.toLowerCase();
      const matchSearch =
        !q ||
        `${c.firstName} ${c.lastName}`.toLowerCase().includes(q) ||
        c.email.toLowerCase().includes(q) ||
        c.position.toLowerCase().includes(q);

      const matchPosition = !filterPosition || c.position === filterPosition;

      return matchSearch && matchPosition;
    });
  }, [candidates, search, filterPosition]);

  // ── Summary stats ─────────────────────────────────────────────────────────
  const avgExp = candidates.length
    ? (candidates.reduce((a, c) => a + c.experience, 0) / candidates.length).toFixed(1)
    : 0;

  const cities = new Set(candidates.map((c) => c.city)).size;

  // ── Table columns ─────────────────────────────────────────────────────────
  const columns: ColumnsType<Candidate> = [
    {
      title: t.recruiter.name,
      key: 'name',
      render: (_, record) => (
        <Space>
          <Avatar
            style={{ background: '#2563EB', fontWeight: 600 }}
            size={36}
          >
            {record.firstName[0]}
            {record.lastName[0]}
          </Avatar>
          <div>
            <Text strong>{record.firstName} {record.lastName}</Text>
            <br />
            <Text type="secondary" style={{ fontSize: 12 }}>
              {record.email}
            </Text>
          </div>
        </Space>
      ),
      sorter: (a, b) =>
        `${a.firstName} ${a.lastName}`.localeCompare(`${b.firstName} ${b.lastName}`),
    },
    {
      title: t.recruiter.position,
      dataIndex: 'position',
      key: 'position',
      render: (pos: string) => <Tag color="blue">{pos}</Tag>,
      sorter: (a, b) => a.position.localeCompare(b.position),
    },
    {
      title: t.recruiter.experience,
      dataIndex: 'experience',
      key: 'experience',
      render: (years: number) => {
        const { color, label } = experienceTag(years);
        return (
          <Space>
            <Tag color={color}>{label}</Tag>
            <Text type="secondary">{years} {t.recruiter.years}</Text>
          </Space>
        );
      },
      sorter: (a, b) => a.experience - b.experience,
    },
    {
      title: t.recruiter.city,
      dataIndex: 'city',
      key: 'city',
      render: (city: string) => (
        <Space>
          <EnvironmentOutlined style={{ color: '#64748B' }} />
          {city}
        </Space>
      ),
    },
    {
      title: t.recruiter.date,
      dataIndex: 'createdAt',
      key: 'createdAt',
      render: (date: string) =>
        new Date(date).toLocaleDateString('fr-FR', {
          day: '2-digit',
          month: 'short',
          year: 'numeric',
        }),
      sorter: (a, b) =>
        new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime(),
      defaultSortOrder: 'descend',
    },
    {
      title: t.recruiter.actions,
      key: 'actions',
      render: (_, record) => (
        <Button
          type="primary"
          ghost
          size="small"
          icon={<EyeOutlined />}
          onClick={() => router.push(`/recruiter/${record.id}`)}
        >
          {t.recruiter.viewProfile}
        </Button>
      ),
    },
  ];

  return (
    <div>
      {/* Page header */}
      <div style={{ marginBottom: 24 }}>
        <Title level={2} style={{ marginBottom: 4 }}>
          {t.recruiter.pageTitle}
        </Title>
        <Text type="secondary">{t.recruiter.pageSubtitle}</Text>
      </div>

      {/* Stats */}
      <Row gutter={16} style={{ marginBottom: 24 }}>
        {[
          {
            icon: <TeamOutlined style={{ color: '#2563EB' }} />,
            value: candidates.length,
            label: 'Total candidats',
            bg: '#EFF6FF',
          },
          {
            icon: <TrophyOutlined style={{ color: '#10B981' }} />,
            value: `${avgExp} ans`,
            label: 'Expérience moy.',
            bg: '#ECFDF5',
          },
          {
            icon: <EnvironmentOutlined style={{ color: '#F59E0B' }} />,
            value: cities,
            label: 'Villes représentées',
            bg: '#FFFBEB',
          },
          {
            icon: <UserOutlined style={{ color: '#8B5CF6' }} />,
            value: positions.length,
            label: 'Postes différents',
            bg: '#F5F3FF',
          },
        ].map((stat, i) => (
          <Col xs={12} sm={6} key={i}>
            <Card
              style={{ background: stat.bg, border: 'none', borderRadius: 12 }}
              bodyStyle={{ padding: '16px' }}
            >
              <Space>
                {stat.icon}
                <div>
                  <Text strong style={{ fontSize: 20 }}>
                    {stat.value}
                  </Text>
                  <br />
                  <Text type="secondary" style={{ fontSize: 12 }}>
                    {stat.label}
                  </Text>
                </div>
              </Space>
            </Card>
          </Col>
        ))}
      </Row>

      {/* Filters */}
      <Card style={{ marginBottom: 16 }}>
        <Row gutter={12}>
          <Col xs={24} sm={14}>
            <Input
              prefix={<SearchOutlined />}
              placeholder={t.recruiter.search}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              allowClear
            />
          </Col>
          <Col xs={24} sm={10}>
            <Select
              style={{ width: '100%' }}
              placeholder={t.recruiter.filterPosition}
              allowClear
              value={filterPosition || undefined}
              onChange={(val) => setFilterPosition(val || '')}
              options={[
                { value: '', label: t.recruiter.allPositions },
                ...positions,
              ]}
            />
          </Col>
        </Row>
      </Card>

      {/* Table */}
      <Card>
        <div style={{ marginBottom: 12 }}>
          <Text type="secondary">
            {filtered.length} {t.recruiter.total}
          </Text>
        </div>
        <Table
          dataSource={filtered}
          columns={columns}
          rowKey="id"
          pagination={{ pageSize: 10, showSizeChanger: true }}
          locale={{ emptyText: <Empty description={t.recruiter.noData} /> }}
          onRow={(record) => ({
            style: { cursor: 'pointer' },
            onDoubleClick: () => router.push(`/recruiter/${record.id}`),
          })}
        />
      </Card>
    </div>
  );
}
