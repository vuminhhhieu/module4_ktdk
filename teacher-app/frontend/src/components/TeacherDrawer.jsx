import React, { useEffect, useState } from 'react';
import {
  Drawer, Form, Input, DatePicker, Select, Button, Space,
  Divider, Table, message, Switch,
} from 'antd';
import { PlusOutlined, DeleteOutlined } from '@ant-design/icons';
import { createTeacher } from '../services/api';

const degreeTypes = ['Cử nhân', 'Thạc sĩ', 'Tiến sĩ', 'Cao đẳng', 'Trung cấp'];

export default function TeacherDrawer({ open, onClose, positions, onSuccess }) {
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);
  const [degrees, setDegrees] = useState([]);

  useEffect(() => {
    if (!open) { form.resetFields(); setDegrees([]); }
  }, [open]);

  const addDegree = () => {
    setDegrees([...degrees, { type: '', school: '', major: '', year: '', isGraduated: true }]);
  };

  const removeDegree = (idx) => setDegrees(degrees.filter((_, i) => i !== idx));

  const updateDegree = (idx, field, value) => {
    const updated = [...degrees];
    updated[idx] = { ...updated[idx], [field]: value };
    setDegrees(updated);
  };

  const handleSubmit = async () => {
    try {
      const values = await form.validateFields();
      setLoading(true);
      await createTeacher({ ...values, degrees });
      message.success('Tạo giáo viên thành công!');
      onSuccess();
      onClose();
    } catch (err) {
      if (err?.response?.data?.message) message.error(err.response.data.message);
    } finally {
      setLoading(false);
    }
  };

  const degreeColumns = [
    {
      title: 'Bằng cấp', dataIndex: 'type', width: 140,
      render: (_, __, idx) => (
        <Select size="small" style={{ width: '100%' }} value={degrees[idx]?.type}
          onChange={(v) => updateDegree(idx, 'type', v)}
          options={degreeTypes.map((t) => ({ label: t, value: t }))} />
      ),
    },
    {
      title: 'Trường', dataIndex: 'school', width: 160,
      render: (_, __, idx) => (
        <Input size="small" value={degrees[idx]?.school}
          onChange={(e) => updateDegree(idx, 'school', e.target.value)} />
      ),
    },
    {
      title: 'Chuyên ngành', dataIndex: 'major', width: 160,
      render: (_, __, idx) => (
        <Input size="small" value={degrees[idx]?.major}
          onChange={(e) => updateDegree(idx, 'major', e.target.value)} />
      ),
    },
    {
      title: 'Năm', dataIndex: 'year', width: 80,
      render: (_, __, idx) => (
        <Input size="small" type="number" value={degrees[idx]?.year}
          onChange={(e) => updateDegree(idx, 'year', e.target.value)} />
      ),
    },
    {
      title: 'Tốt nghiệp', dataIndex: 'isGraduated', width: 90,
      render: (_, __, idx) => (
        <Switch size="small" checked={degrees[idx]?.isGraduated}
          onChange={(v) => updateDegree(idx, 'isGraduated', v)} />
      ),
    },
    {
      title: '', width: 40,
      render: (_, __, idx) => (
        <Button danger type="text" size="small" icon={<DeleteOutlined />} onClick={() => removeDegree(idx)} />
      ),
    },
  ];

  return (
    <Drawer
      title="Tạo thông tin giáo viên mới"
      open={open}
      onClose={onClose}
      width={600}
      footer={
        <div style={{ textAlign: 'right' }}>
          <Space>
            <Button onClick={onClose}>Huỷ</Button>
            <Button type="primary" loading={loading} onClick={handleSubmit}>Lưu</Button>
          </Space>
        </div>
      }
    >
      <Divider orientation="left">Thông tin cá nhân</Divider>
      <Form form={form} layout="vertical" size="middle">
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0 16px' }}>
          <Form.Item label="Họ và tên" name="name" rules={[{ required: true, message: 'Nhập tên!' }]}>
            <Input placeholder="Nhập họ và tên" />
          </Form.Item>
          <Form.Item label="Ngày sinh" name="dob">
            <DatePicker style={{ width: '100%' }} format="DD/MM/YYYY" placeholder="Chọn ngày sinh" />
          </Form.Item>
          <Form.Item label="Số điện thoại" name="phoneNumber">
            <Input placeholder="Nhập số điện thoại" />
          </Form.Item>
          <Form.Item label="Email" name="email" rules={[{ required: true, type: 'email', message: 'Email không hợp lệ!' }]}>
            <Input placeholder="Nhập email" />
          </Form.Item>
          <Form.Item label="Số CCCD" name="identity">
            <Input placeholder="Nhập số CCCD" />
          </Form.Item>
          <Form.Item label="Địa chỉ" name="address">
            <Input placeholder="Nhập địa chỉ" />
          </Form.Item>
        </div>

        <Divider orientation="left">Thông tin công tác</Divider>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0 16px' }}>
          <Form.Item label="Ngày bắt đầu" name="startDate">
            <DatePicker style={{ width: '100%' }} format="DD/MM/YYYY" />
          </Form.Item>
          <Form.Item label="Ngày kết thúc" name="endDate">
            <DatePicker style={{ width: '100%' }} format="DD/MM/YYYY" />
          </Form.Item>
        </div>
        <Form.Item label="Vị trí công tác" name="teacherPositions">
          <Select
            mode="multiple"
            placeholder="Chọn vị trí công tác"
            options={positions.map((p) => ({ label: p.name, value: p._id }))}
          />
        </Form.Item>

        <Divider orientation="left">Học vị</Divider>
        <Table
          dataSource={degrees.map((d, i) => ({ ...d, key: i }))}
          columns={degreeColumns}
          pagination={false}
          size="small"
          style={{ marginBottom: 12 }}
          locale={{ emptyText: 'Chưa có học vị' }}
        />
        <Button icon={<PlusOutlined />} onClick={addDegree} size="small">Thêm học vị</Button>
      </Form>
    </Drawer>
  );
}
