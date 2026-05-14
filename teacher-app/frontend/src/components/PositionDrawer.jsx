import React, { useEffect, useState } from 'react';
import { Drawer, Form, Input, Button, Space, message, Radio } from 'antd';
import { createTeacherPosition } from '../services/api';

export default function PositionDrawer({ open, onClose, onSuccess }) {
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);

  useEffect(() => { if (!open) form.resetFields(); }, [open]);

  const handleSubmit = async () => {
    try {
      const values = await form.validateFields();
      setLoading(true);
      await createTeacherPosition(values);
      message.success('Tạo vị trí công tác thành công!');
      onSuccess();
      onClose();
    } catch (err) {
      if (err?.response?.data?.message) message.error(err.response.data.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Drawer
      title={<><span style={{ marginRight: 8 }}>✕</span> Vị trí công tác</>}
      open={open}
      onClose={onClose}
      width={420}
      footer={
        <div style={{ textAlign: 'right' }}>
          <Space>
            <Button onClick={onClose}>Huỷ</Button>
            <Button type="primary" loading={loading} onClick={handleSubmit} icon={<span>💾</span>}>Lưu</Button>
          </Space>
        </div>
      }
    >
      <Form form={form} layout="vertical">
        <Form.Item label={<><span style={{ color: 'red' }}>*</span> Mã</>} name="code" rules={[{ required: true, message: 'Nhập mã!' }]}>
          <Input placeholder="Nhập mã vị trí" />
        </Form.Item>
        <Form.Item label={<><span style={{ color: 'red' }}>*</span> Tên</>} name="name" rules={[{ required: true, message: 'Nhập tên!' }]}>
          <Input placeholder="Nhập tên vị trí" />
        </Form.Item>
        <Form.Item label={<><span style={{ color: 'red' }}>*</span> Mô tả</>} name="des">
          <Input.TextArea rows={4} placeholder="Nhập mô tả" />
        </Form.Item>
        <Form.Item label={<><span style={{ color: 'red' }}>*</span> Trạng thái</>} name="isActive" initialValue={true}>
          <Radio.Group>
            <Radio.Button value={true}>Hoạt động</Radio.Button>
            <Radio.Button value={false}>Ngừng</Radio.Button>
          </Radio.Group>
        </Form.Item>
      </Form>
    </Drawer>
  );
}
