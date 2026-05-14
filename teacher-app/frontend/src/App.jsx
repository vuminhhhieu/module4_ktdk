import React from 'react';
import { Routes, Route, Link, useLocation } from 'react-router-dom';
import { Layout, Menu, Avatar, Space, Typography } from 'antd';
import { TeamOutlined, ApartmentOutlined, UserOutlined } from '@ant-design/icons';
import TeachersPage from './pages/TeachersPage';
import PositionsPage from './pages/PositionsPage';

const { Header, Sider, Content } = Layout;
const { Text } = Typography;

const menuItems = [
  {
    key: '/teachers',
    icon: <TeamOutlined />,
    label: <Link to="/teachers">Giáo viên</Link>,
  },
  {
    key: '/positions',
    icon: <ApartmentOutlined />,
    label: <Link to="/positions">Vị trí công tác</Link>,
  },
];

export default function App() {
  const location = useLocation();

  return (
    <Layout style={{ minHeight: '100vh' }}>
      <Sider width={220} style={{ background: '#fff', borderRight: '1px solid #f0f0f0' }}>
        <div style={{ padding: '20px 16px', borderBottom: '1px solid #f0f0f0' }}>
          <Text strong style={{ fontSize: 16, color: '#7c3aed' }}>🎓 Quản lý GV</Text>
        </div>
        <Menu
          mode="inline"
          selectedKeys={[location.pathname]}
          items={menuItems}
          style={{ borderRight: 0, marginTop: 8 }}
        />
      </Sider>

      <Layout>
        <Header style={{ background: '#fff', padding: '0 24px', borderBottom: '1px solid #f0f0f0', display: 'flex', alignItems: 'center', justifyContent: 'flex-end' }}>
          <Space>
            <Text style={{ color: '#888', fontSize: 13 }}>Tổng số</Text>
            <Text style={{ color: '#888', fontSize: 13 }}>|</Text>
            <Space size={8}>
              <Avatar icon={<UserOutlined />} size={28} style={{ background: '#7c3aed' }} />
              <Text style={{ fontSize: 13 }}>Tài khoản</Text>
            </Space>
          </Space>
        </Header>

        <Content>
          <Routes>
            <Route path="/" element={<TeachersPage />} />
            <Route path="/teachers" element={<TeachersPage />} />
            <Route path="/positions" element={<PositionsPage />} />
          </Routes>
        </Content>
      </Layout>
    </Layout>
  );
}
