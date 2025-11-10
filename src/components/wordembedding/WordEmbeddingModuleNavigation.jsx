import React from 'react'
import './WordEmbeddingGlobalStyles.css'
import './WordEmbeddingModuleNavigation.css'

export default function WordEmbeddingModuleNavigation({ currentModule, onModuleChange }) {
  const modules = [
    {
      id: 1,
      title: '模块一：词嵌入初体验',
      description: '对比One-Hot编码与词嵌入的优势',
      icon: '🧠',
      color: '#2dd4bf'
    },
    {
      id: 2,
      title: '模块二：Word2Vec算法',
      description: '探索CBOW与Skip-Gram两种模型',
      icon: '🔗',
      color: '#3b82f6'
    },

    {
      id: 3,
      title: '模块三：训练过程模拟',
      description: '交互式体验词嵌入模型的训练过程',
      icon: '🚀',
      color: '#f472b6'
    },
    {
      id: 4,
      title: '模块四：代码实现可视化',
      description: '看见代码如何工作 - 交互式代码可视化',
      icon: '💻',
      color: '#fde047'
    },
    {
      id: 5,
      title: '模块五：实际应用',
      description: 'AI如何利用嵌入模型实现语义搜索与文本分类',
      icon: '⚙️',
      color: '#e2e8f0'
    }
  ]

  return (
    <div className="wordembedding-module-navigation">
      <div className="nav-header">
        <h2>🧠 词嵌入探索实验室</h2>
        <p className="nav-subtitle">选择一个模块开始学习</p>
      </div>

      <div className="nav-modules">
        {modules.map((module) => (
          <button
            key={module.id}
            className={`nav-module ${currentModule === module.id ? 'active' : ''}`}
            onClick={() => onModuleChange(module.id)}
            style={{
              borderLeft: `4px solid ${module.color}`,
              '--module-color': module.color
            }}
          >
            <div className="module-icon">{module.icon}</div>
            <div className="module-content">
              <h3>{module.title}</h3>
              <p>{module.description}</p>
            </div>
          </button>
        ))}
      </div>
    </div>
  )
}