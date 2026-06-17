'use client';

import { useParams, useRouter } from 'next/navigation';
import { useSelector } from 'react-redux';
import {
  Button,
  Card,
  Tag,
  Typography,
  Space,
  Row,
  Col,
  Divider,
  Avatar,
  Descriptions,
  Result,
} from 'antd';
import {
  ArrowLeftOutlined,
  MailOutlined,
  PhoneOutlined,
  EnvironmentOutlined,
  BookOutlined,
  TrophyOutlined,
  CalendarOutlined,
} from '@ant-design/icons';
import { RootState } from '@/store';
import { useLanguage } from '@/i18n/LanguageContext';

const { Title, Text, Paragraph } = Typography;

// Tag color per skill category (heuristic)
function skillColor(skill: string): string {
  const lower = skill.toLowerCase();
  if (['react', 'vue', 'angular', 'next', 'html', 'css', 'antd', 'tailwind'].some((k) => lower.includes(k)))
    return 'blue';
  if (['node', 'python', 'java', 'php', 'go', 'rust', 'django', 'spring'].some((k) => lower.includes(k)))
    return 'green';
  if (['sql', 'postgresql', 'mongodb', 'redis', 'mysql', 'firebase'].some((k) => lower.includes(k)))
    return 'orange';
  if (['docker', 'aws', 'gcp', 'azure', 'kubernetes', 'ci/cd'].some((k) => lower.includes(k)))
    return 'purple';
  if (['machine learning', 'deep learning', 'ai', 'tensorflow', 'pytorch', 'pandas'].some((k) => lower.includes(k)))
    return 'magenta';
  return 'default';
}

export default function CandidateDetailPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const { t } = useLanguage();

  const candidate = useSelector((s: RootState) =>
    s.candidates.list.find((c) => c.id === id)
  );

  if (!candidate) {
    return (
      <Result
        status="404"
        title={t.detail.notFound}
        extra={
          <Button type="primary" onClick={() => router.push('/recruiter')}>
            {t.detail.backToList}
          </Button>
        }
      />
    );
  }

  const initials = `${candidate.firstName[0]}${candidate.lastName[0]}`;
  const educationLabel = t.education[candidate.education] ?? candidate.education;

  return (
    <div style={{ maxWidth: 900, margin: '0 auto' }}>
      {/* Back button */}
      <Button
        type="link"
        icon={<ArrowLeftOutlined />}
        onClick={() => router.back()}
        style={{ marginBottom: 24, paddingLeft: 0, color: '#2563EB' }}
      >
        {t.detail.backToList}
      </Button>

      {/* Hero card */}
      <Card style={{ marginBottom: 20 }}>
        <Row gutter={24} align="middle">
          <Col>
            <Avatar
              size={80}
              style={{
                background: 'linear-gradient(135deg, #2563EB, #3B82F6)',
                fontSize: 28,
                fontWeight: 700,
              }}
            >
              {initials}
            </Avatar>
          </Col>
          <Col flex="auto">
            <Title level={3} style={{ marginBottom: 2 }}>
              {candidate.firstName} {candidate.lastName}
            </Title>
            <Tag color="blue" style={{ fontSize: 14, padding: '2px 10px', borderRadius: 8 }}>
              {candidate.position}
            </Tag>
          </Col>
          <Col>
            <Space direction="vertical" style={{ textAlign: 'right' }}>
              <Space>
                <CalendarOutlined style={{ color: '#64748B' }} />
                <Text type="secondary">
                  {new Date(candidate.createdAt).toLocaleDateString('fr-FR', {
                    day: '2-digit',
                    month: 'long',
                    year: 'numeric',
                  })}
                </Text>
              </Space>
            </Space>
          </Col>
        </Row>
      </Card>

      <Row gutter={20}>
        {/* Left column */}
        <Col xs={24} lg={12}>
          {/* Personal Info */}
          <Card
            title={
              <Space>
                <MailOutlined style={{ color: '#2563EB' }} />
                {t.detail.personalInfo}
              </Space>
            }
            style={{ marginBottom: 20 }}
          >
            <Descriptions column={1} size="small">
              <Descriptions.Item
                label={
                  <Space>
                    <MailOutlined /> {t.candidate.email}
                  </Space>
                }
              >
                <a href={`mailto:${candidate.email}`}>{candidate.email}</a>
              </Descriptions.Item>
              <Descriptions.Item
                label={
                  <Space>
                    <PhoneOutlined /> {t.candidate.phone}
                  </Space>
                }
              >
                <a href={`tel:${candidate.phone}`}>{candidate.phone}</a>
              </Descriptions.Item>
              <Descriptions.Item
                label={
                  <Space>
                    <EnvironmentOutlined /> {t.candidate.city}
                  </Space>
                }
              >
                {candidate.city}
              </Descriptions.Item>
            </Descriptions>
          </Card>

          {/* Professional Info */}
          <Card
            title={
              <Space>
                <TrophyOutlined style={{ color: '#10B981' }} />
                {t.detail.professionalInfo}
              </Space>
            }
          >
            <Descriptions column={1} size="small">
              <Descriptions.Item label={t.candidate.experience}>
                <Text strong>
                  {candidate.experience} {t.detail.years}
                </Text>
              </Descriptions.Item>
              <Descriptions.Item label={t.candidate.education}>
                <Tag color="geekblue">{educationLabel}</Tag>
              </Descriptions.Item>
            </Descriptions>
          </Card>
        </Col>

        {/* Right column */}
        <Col xs={24} lg={12}>
          {/* Skills */}
          <Card
            title={
              <Space>
                <BookOutlined style={{ color: '#8B5CF6' }} />
                {t.detail.skills}
              </Space>
            }
            style={{ marginBottom: 20 }}
          >
            {candidate.skills.length > 0 ? (
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                {candidate.skills.map((skill) => (
                  <Tag
                    key={skill}
                    color={skillColor(skill)}
                    style={{ padding: '4px 10px', fontSize: 13, borderRadius: 6 }}
                  >
                    {skill}
                  </Tag>
                ))}
              </div>
            ) : (
              <Text type="secondary">{t.detail.noSkills}</Text>
            )}
          </Card>

          {/* Bio */}
          {candidate.bio && (
            <Card
              title={
                <Space>
                  <BookOutlined style={{ color: '#F59E0B' }} />
                  {t.detail.bio}
                </Space>
              }
            >
              <Paragraph style={{ lineHeight: 1.8, marginBottom: 0 }}>
                {candidate.bio}
              </Paragraph>
            </Card>
          )}
        </Col>
      </Row>

      {/* Actions */}
      <Divider />
      <Space>
        <Button
          type="primary"
          icon={<MailOutlined />}
          href={`mailto:${candidate.email}`}
        >
          Contacter
        </Button>
        <Button onClick={() => router.push('/recruiter')}>
          {t.detail.backToList}
        </Button>
      </Space>
    </div>
  );
}
