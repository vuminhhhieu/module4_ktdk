import React, { useEffect, useState } from 'react';
import { Table, Button, Tag, Space, Avatar, Typography, Input } from 'antd';
import { PlusOutlined, SearchOutlined, UserOutlined } from '@ant-design/icons';
import { getTeachers, getTeacherPositions } from '../services/api';
import TeacherDrawer from '../components/TeacherDrawer';

const { Text } = Typography;

export default function TeachersPage() {
  const [teachers, setTeachers] = useState([]);
  const [positions, setPositions] = useState([]);
  const [loading, setLoading] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [pagination, setPagination] = useState({ current: 1, pageSize: 10, total: 0 });

  const fetchTeachers = async (page = 1, limit = 10) => {
    setLoading(true);
    try {
      const res = await getTeachers({ page, limit });
      setTeachers(res.data.data);
      setPagination((prev) => ({ ...prev, total: res.data.pagination.total, current: page, pageSize: limit }));
    } finally {
      setLoading(false);
    }
  };

  const fetchPositions = async () => {
    const res = await getTeacherPositions();
    setPositions(res.data.data);
  };

  useEffect(() => { fetchTeachers(); fetchPositions(); }, []);

  const handleTableChange = (pag) => fetchTeachers(pag.current, pag.pageSize);

  const columns = [
    {
      title: 'Mã',
      dataIndex: 'code',
      width: 120,
      render: (v) => <Text code style={{ fontSize: 12 }}>{v}</Text>,
    },
    {
      title: 'Giáo viên',
      dataIndex: 'name',
      width: 220,
      render: (name, row) => (
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <Avatar icon={<UserOutlined />} size={36} style={{ background: '#7c3aed', flexShrink: 0 }} />
          <div>
            <div style={{ fontWeight: 600, fontSize: 13 }}>{name}</div>
            <div style={{ color: '#888', fontSize: 12 }}>{row.email}</div>
            <div style={{ color: '#888', fontSize: 12 }}>{row.phoneNumber}</div>
          </div>
        </div>
      ),
    },
    {
      title: 'Trình độ (cử nhân)',
      dataIndex: 'degrees',
      width: 200,
      render: (degrees) => {
        if (!degrees?.length) return <Text type="secondary">—</Text>;
        return (
          <div>
            {degrees.map((d, i) => (
              <div key={i} style={{ fontSize: 12 }}>
                <Text strong>{d.type}</Text>
                {d.major ? <span style={{ color: '#555' }}> - {d.major}</span> : null}
                {d.school ? <div style={{ color: '#888' }}>Chuyên ngành: {d.school}</div> : null}
              </div>
            ))}
          </div>
        );
      },
    },
    {
      title: 'Số điện thoại',
      dataIndex: 'phoneNumber',
      width: 130,
      render: (v) => v || '—',
    },
    {
      title: 'TT Công tác',
      dataIndex: 'teacherPositions',
      width: 160,
      render: (pos) => {
        if (!pos?.length) return <Text type="secondary">Giáo viên bộ môn</Text>;
        return pos.map((p) => <div key={p._id} style={{ fontSize: 12 }}>{p.name}</div>);
      },
    },
    {
      title: 'Địa chỉ',
      dataIndex: 'address',
      width: 140,
      render: (v) => <Text style={{ fontSize: 12 }}>{v || '—'}</Text>,
    },
    {
      title: 'Trạng thái',
      dataIndex: 'isActive',
      width: 120,
      render: (v) => v
        ? <Tag color="green" style={{ borderRadius: 20 }}>Đang Công Tác</Tag>
        : <Tag color="default" style={{ borderRadius: 20 }}>Đã nghỉ</Tag>,
    },
    {
      title: 'Hành động',
      width: 100,
      render: (_, row) => (
        <Space>
          <Text style={{ fontSize: 12, color: '#888' }}>
            {row.degrees?.length > 0
              ? `${row.degrees.length} - Chi tiết`
              : '0 - Chi tiết'}
          </Text>
        </Space>
      ),
    },
  ];

  return (
    <div style={{ padding: '24px', background: '#f5f5f5', minHeight: '100vh' }}>
      <div style={{ background: '#fff', borderRadius: 8, padding: '20px', boxShadow: '0 1px 4px rgba(0,0,0,0.08)' }}>
        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
          <Input
            prefix={<SearchOutlined style={{ color: '#bbb' }} />}
            placeholder="Tìm kiếm..."
            style={{ width: 280 }}
          />
          <Space>
            <Button icon={<span>☰</span>}>Tổng số</Button>
            <Button type="primary" icon={<PlusOutlined />} onClick={() => setDrawerOpen(true)}
              style={{ background: '#7c3aed', borderColor: '#7c3aed' }}>
              Tạo mới
            </Button>
          </Space>
        </div>

        <Table
          rowKey="_id"
          dataSource={teachers}
          columns={columns}
          loading={loading}
          pagination={{
            ...pagination,
            showSizeChanger: true,
            showTotal: (total, range) => `${range[0]}-${range[1]} / ${total} trang`,
            pageSizeOptions: ['5', '10', '20', '50'],
          }}
          onChange={handleTableChange}
          scroll={{ x: 1100 }}
          size="middle"
        />
      </div>

      <TeacherDrawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        positions={positions}
        onSuccess={() => fetchTeachers(pagination.current, pagination.pageSize)}
      />
    </div>
  );
}
