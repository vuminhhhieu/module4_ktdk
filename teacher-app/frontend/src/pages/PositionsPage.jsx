import React, { useEffect, useState } from 'react';
import { Table, Button, Tag, Typography, Space } from 'antd';
import { PlusOutlined, SettingOutlined } from '@ant-design/icons';
import { getTeacherPositions } from '../services/api';
import PositionDrawer from '../components/PositionDrawer';

const { Text } = Typography;

export default function PositionsPage() {
  const [positions, setPositions] = useState([]);
  const [loading, setLoading] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);

  const fetchPositions = async () => {
    setLoading(true);
    try {
      const res = await getTeacherPositions();
      setPositions(res.data.data);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchPositions(); }, []);

  const columns = [
    {
      title: 'STT',
      width: 60,
      render: (_, __, idx) => <Text style={{ color: '#888' }}>{idx + 1}</Text>,
    },
    {
      title: 'Mã',
      dataIndex: 'code',
      width: 100,
      render: (v) => <Text strong>{v}</Text>,
    },
    {
      title: 'Tên',
      dataIndex: 'name',
      render: (v) => <Text>{v}</Text>,
    },
    {
      title: 'Trạng thái',
      dataIndex: 'isActive',
      width: 130,
      render: (v) => v
        ? <Tag color="green" style={{ borderRadius: 20 }}>Đang hoạt động</Tag>
        : <Tag color="default" style={{ borderRadius: 20 }}>Ngừng</Tag>,
    },
    {
      title: 'Mô tả',
      dataIndex: 'des',
      render: (v) => <Text style={{ color: '#555' }}>{v || '—'}</Text>,
    },
    {
      title: '',
      width: 50,
      render: () => (
        <Button type="text" icon={<SettingOutlined style={{ color: '#7c3aed' }} />} />
      ),
    },
  ];

  return (
    <div style={{ padding: '24px', background: '#f5f5f5', minHeight: '100vh' }}>
      <div style={{ background: '#fff', borderRadius: 8, padding: '20px', boxShadow: '0 1px 4px rgba(0,0,0,0.08)' }}>
        <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: 16 }}>
          <Space>
            <Button>Tổng số</Button>
            <Button type="primary" icon={<PlusOutlined />} onClick={() => setDrawerOpen(true)}
              style={{ background: '#7c3aed', borderColor: '#7c3aed' }}>
              Làm mới
            </Button>
          </Space>
        </div>

        <Table
          rowKey="_id"
          dataSource={positions}
          columns={columns}
          loading={loading}
          pagination={false}
          size="middle"
        />
      </div>

      <PositionDrawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        onSuccess={fetchPositions}
      />
    </div>
  );
}
