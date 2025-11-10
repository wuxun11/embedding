import React, { useState, useEffect } from 'react'
import { Routes, Route, Link, useLocation } from 'react-router-dom'
import './WordEmbeddingGlobalStyles.css'
import { Layout, Menu, Typography, Space, Button } from 'antd'
import {
  HomeOutlined,
  DatabaseOutlined,
  CloudOutlined,
  AppstoreOutlined,
  CodeOutlined,
  MenuFoldOutlined,
  MenuUnfoldOutlined,
  FullscreenOutlined,
  FullscreenExitOutlined,
  RocketOutlined
} from '@ant-design/icons'

import WordEmbeddingHome from './WordEmbeddingHome'
import WordEmbeddingModule1 from './WordEmbeddingModule1'
import WordEmbeddingModule2 from './WordEmbeddingModule2'
import WordEmbeddingModule3 from './WordEmbeddingModule3'
import WordEmbeddingModule4 from './WordEmbeddingModule4'
import WordEmbeddingModule5 from './WordEmbeddingModule5'

const { Sider, Content, Footer } = Layout
const { Title } = Typography

export default function WordEmbeddingPage() {
  const location = useLocation()
  const [collapsed, setCollapsed] = useState(false)
  const [isFullscreen, setIsFullscreen] = useState(false)

  // 全屏功能
  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().then(() => {
        setIsFullscreen(true)
      }).catch(err => {
        console.log('全屏请求失败:', err)
      })
    } else {
      if (document.exitFullscreen) {
        document.exitFullscreen().then(() => {
          setIsFullscreen(false)
        }).catch(err => {
          console.log('退出全屏失败:', err)
        })
      }
    }
  }

  // 监听全屏状态变化
  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement)
    }

    document.addEventListener('fullscreenchange', handleFullscreenChange)
    return () => {
      document.removeEventListener('fullscreenchange', handleFullscreenChange)
    }
  }, [])

  const menuItems = [
    {
      key: '/',
      icon: <HomeOutlined />,
      label: <Link to="/">首页</Link>
    },
    {
      key: '/module1',
      icon: <DatabaseOutlined />,
      label: <Link to="/module1">词嵌入初体验</Link>
    },
    {
      key: '/module2',
      icon: <CloudOutlined />,
      label: <Link to="/module2">Word2Vec算法</Link>
    },
    {
      key: '/module3',
      icon: <AppstoreOutlined />,
      label: <Link to="/module3">训练过程模拟</Link>
    },
    {
      key: '/module4',
      icon: <CodeOutlined />,
      label: <Link to="/module4">代码实现可视化</Link>
    },
    {
      key: '/module5',
      icon: <RocketOutlined />,
      label: <Link to="/module5">实际应用</Link>
    }
  ]

  return (
    <div className="wordembedding-main-container">
      <Sider
        trigger={null}
        collapsible
        collapsed={collapsed}
        style={{
          background: 'rgba(13, 148, 136, 0.95)',
          borderRight: '1px solid rgba(45, 212, 191, 0.3)',
          position: 'fixed',
          height: '100vh',
          zIndex: 1000,
          left: 0,
          top: 0,
          backdropFilter: 'blur(10px)'
        }}
        width={250}
      >
        <div style={{
          padding: '20px 16px',
          borderBottom: '1px solid rgba(45, 212, 191, 0.3)',
          textAlign: collapsed ? 'center' : 'left',
          background: 'rgba(45, 212, 191, 0.1)'
        }}>
          <Title level={4} style={{
            color: '#2dd4bf',
            margin: 0,
            fontSize: collapsed ? '16px' : '18px',
            textShadow: '0 0 10px rgba(45, 212, 191, 0.5)'
          }}>
            {collapsed ? '🧠' : '🧠 词嵌入探索实验室'}
          </Title>
        </div>
        <Menu
          theme="dark"
          mode="inline"
          selectedKeys={[location.pathname]}
          items={menuItems}
          style={{
            background: 'rgba(13, 148, 136, 0.8)',
            borderRight: 'none',
            backdropFilter: 'blur(5px)'
          }}
        />
      </Sider>

      <div className={`wordembedding-content-wrapper ${collapsed ? 'collapsed' : ''}`}>
        <div style={{
          background: 'rgba(13, 148, 136, 0.95)',
          padding: '0 16px',
          borderBottom: '1px solid rgba(45, 212, 191, 0.3)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          height: '64px',
          position: 'sticky',
          top: 0,
          zIndex: 999,
          backdropFilter: 'blur(10px)'
        }}>
          <Button
            type="text"
            icon={collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
            onClick={() => setCollapsed(!collapsed)}
            style={{ color: '#2dd4bf' }}
          />
          <Button
            type="text"
            icon={isFullscreen ? <FullscreenExitOutlined /> : <FullscreenOutlined />}
            onClick={toggleFullscreen}
            style={{ color: '#2dd4bf' }}
          />
        </div>

        <Content style={{ minHeight: 'calc(100vh - 64px - 80px)', padding: 0 }}>
          <Routes>
            <Route path="/" element={<WordEmbeddingHome />} />
            <Route path="/module1" element={<WordEmbeddingModule1 />} />
            <Route path="/module2" element={<WordEmbeddingModule2 />} />
            <Route path="/module3" element={<WordEmbeddingModule3 />} />
            <Route path="/module4" element={<WordEmbeddingModule4 />} />
            <Route path="/module5" element={<WordEmbeddingModule5 />} />
          </Routes>
        </Content>

        <Footer style={{
          textAlign: 'center',
          background: 'rgba(13, 148, 136, 0.95)',
          borderTop: '1px solid rgba(45, 212, 191, 0.3)',
          color: '#d1fae5',
          padding: '16px',
          height: '80px',
          backdropFilter: 'blur(10px)',
          flexShrink: 0
        }}>
          <Space direction="vertical" size="small">
            <div>🧠 词嵌入探索实验室</div>
            <div>深入理解AI如何将文字转化为数学向量！</div>
          </Space>
        </Footer>
      </div>
    </div>
  )
}