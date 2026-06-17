'use client';

import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { useRouter } from 'next/navigation';
import {
  Form,
  Input,
  InputNumber,
  Select,
  Button,
  Card,
  Typography,
  Space,
  Tag,
  Result,
  Row,
  Col,
  Divider,
} from 'antd';
import {
  UserOutlined,
  MailOutlined,
  PhoneOutlined,
  EnvironmentOutlined,
  TrophyOutlined,
  BookOutlined,
  SendOutlined,
  ReloadOutlined,
} from '@ant-design/icons';
import { addCandidate } from '@/store/candidatesSlice';
import { useLanguage } from '@/i18n/LanguageContext';
import { EducationLevel } from '@/types/candidate';

const { Title, Text } = Typography;
const { TextArea } = Input;

export default function CandidatePage() {
  const [form] = Form.useForm();
  const dispatch = useDispatch();
  const router = useRouter();
  const { t } = useLanguage();

  const [submitted, setSubmitted] = useState(false);
  const [skills, setSkills] = useState<string[]>([]);
  const [skillInput, setSkillInput] = useState('');

  // ── Skills tag input ────────────────────────────────────────────────────────
  const handleSkillKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if ((e.key === 'Enter' || e.key === ',') && skillInput.trim()) {
      e.preventDefault();
      const value = skillInput.trim();
      if (!skills.includes(value)) {
        setSkills([...skills, value]);
      }
      setSkillInput('');
    }
  };

  const removeSkill = (skill: string) => {
    setSkills(skills.filter((s) => s !== skill));
  };

  // ── Submit ─────────────────────────────────────────────────────────────────
  const onFinish = (values: {
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    city: string;
    position: string;
    experience: number;
    education: EducationLevel;
    bio: string;
  }) => {
    dispatch(addCandidate({ ...values, skills }));
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', paddingTop: 60 }}>
        <Card style={{ maxWidth: 500, width: '100%', textAlign: 'center' }}>
          <Result
            status="success"
            title={t.candidate.successTitle}
            subTitle={t.candidate.successMsg}
            extra={[
              <Button
                key="recruiter"
                type="primary"
                onClick={() => router.push('/recruiter')}
              >
                {t.nav.recruiter}
              </Button>,
              <Button
                key="new"
                onClick={() => {
                  setSubmitted(false);
                  setSkills([]);
                  form.resetFields();
                }}
              >
                {t.candidate.reset}
              </Button>,
            ]}
          />
        </Card>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: 800, margin: '0 auto' }}>
      {/* Page header */}
      <div style={{ marginBottom: 32 }}>
        <Title level={2} style={{ marginBottom: 4 }}>
          {t.candidate.pageTitle}
        </Title>
        <Text type="secondary">{t.candidate.pageSubtitle}</Text>
      </div>

      <Card>
        <Form
          form={form}
          layout="vertical"
          onFinish={onFinish}
          requiredMark={false}
        >
          {/* Personal Info */}
          <Divider orientation="left">
            <Space>
              <UserOutlined />
              {t.detail.personalInfo}
            </Space>
          </Divider>

          <Row gutter={16}>
            <Col xs={24} sm={12}>
              <Form.Item
                name="firstName"
                label={t.candidate.firstName}
                rules={[{ required: true, message: t.candidate.required }]}
              >
                <Input prefix={<UserOutlined />} placeholder="Yasmine" />
              </Form.Item>
            </Col>
            <Col xs={24} sm={12}>
              <Form.Item
                name="lastName"
                label={t.candidate.lastName}
                rules={[{ required: true, message: t.candidate.required }]}
              >
                <Input prefix={<UserOutlined />} placeholder="Benali" />
              </Form.Item>
            </Col>
          </Row>

          <Row gutter={16}>
            <Col xs={24} sm={12}>
              <Form.Item
                name="email"
                label={t.candidate.email}
                rules={[
                  { required: true, message: t.candidate.required },
                  { type: 'email', message: t.candidate.invalidEmail },
                ]}
              >
                <Input prefix={<MailOutlined />} placeholder="yasmine@example.com" />
              </Form.Item>
            </Col>
            <Col xs={24} sm={12}>
              <Form.Item
                name="phone"
                label={t.candidate.phone}
                rules={[
                  { required: true, message: t.candidate.required },
                  {
                    pattern: /^[0-9+\s]{8,15}$/,
                    message: t.candidate.invalidPhone,
                  },
                ]}
              >
                <Input prefix={<PhoneOutlined />} placeholder="0661234567" />
              </Form.Item>
            </Col>
          </Row>

          <Form.Item
            name="city"
            label={t.candidate.city}
            rules={[{ required: true, message: t.candidate.required }]}
          >
            <Input prefix={<EnvironmentOutlined />} placeholder="Casablanca" />
          </Form.Item>

          {/* Professional Info */}
          <Divider orientation="left">
            <Space>
              <TrophyOutlined />
              {t.detail.professionalInfo}
            </Space>
          </Divider>

          <Form.Item
            name="position"
            label={t.candidate.position}
            rules={[{ required: true, message: t.candidate.required }]}
          >
            <Input placeholder="Développeur Frontend, Data Scientist…" />
          </Form.Item>

          <Row gutter={16}>
            <Col xs={24} sm={12}>
              <Form.Item
                name="experience"
                label={t.candidate.experience}
                rules={[{ required: true, message: t.candidate.required }]}
              >
                <InputNumber
                  min={0}
                  max={50}
                  style={{ width: '100%' }}
                  addonAfter={t.candidate.experienceYears}
                />
              </Form.Item>
            </Col>
            <Col xs={24} sm={12}>
              <Form.Item
                name="education"
                label={t.candidate.education}
                rules={[{ required: true, message: t.candidate.required }]}
              >
                <Select
                  placeholder="Sélectionnez…"
                  options={Object.entries(t.education).map(([value, label]) => ({
                    value,
                    label,
                  }))}
                />
              </Form.Item>
            </Col>
          </Row>

          {/* Skills */}
          <Divider orientation="left">
            <Space>
              <BookOutlined />
              {t.detail.skills}
            </Space>
          </Divider>

          <Form.Item label={t.candidate.skills}>
            <Input
              value={skillInput}
              onChange={(e) => setSkillInput(e.target.value)}
              onKeyDown={handleSkillKeyDown}
              placeholder="React, TypeScript, Python…"
            />
            {skills.length > 0 && (
              <div style={{ marginTop: 8, display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                {skills.map((s) => (
                  <Tag
                    key={s}
                    closable
                    onClose={() => removeSkill(s)}
                    color="blue"
                  >
                    {s}
                  </Tag>
                ))}
              </div>
            )}
          </Form.Item>

          {/* Bio */}
          <Form.Item name="bio" label={t.candidate.bio}>
            <TextArea
              rows={4}
              placeholder="Présentez-vous et expliquez votre motivation…"
              showCount
              maxLength={1000}
            />
          </Form.Item>

          {/* Actions */}
          <Form.Item style={{ marginBottom: 0 }}>
            <Space>
              <Button
                type="primary"
                htmlType="submit"
                icon={<SendOutlined />}
                size="large"
              >
                {t.candidate.submit}
              </Button>
              <Button
                icon={<ReloadOutlined />}
                size="large"
                onClick={() => {
                  form.resetFields();
                  setSkills([]);
                }}
              >
                {t.candidate.reset}
              </Button>
            </Space>
          </Form.Item>
        </Form>
      </Card>
    </div>
  );
}
