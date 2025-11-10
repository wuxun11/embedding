import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import './WordEmbeddingGlobalStyles.css'
import './WordEmbeddingModule1.css'

const WordEmbeddingModule1 = ({ moduleNumber = 1 }) => {
  const navigate = useNavigate()
  const [isLoading, setIsLoading] = useState(false)
  const [selectedWord, setSelectedWord] = useState(null)
  const [show2DVisualization, setShow2DVisualization] = useState(false)
  const [isAnimating, setIsAnimating] = useState(false)
  const [visualizationStep, setVisualizationStep] = useState(0)

  // 模拟加载状态
  useEffect(() => {
    const loadResources = async () => {
      setIsLoading(true)
      // 模拟资源加载延迟
      await new Promise(resolve => setTimeout(resolve, 1000))
      setIsLoading(false)
    }

    loadResources()
  }, [moduleNumber])

  const handleNextModule = () => {
    navigate('/module2')
  }

  const handlePrevModule = () => {
    navigate('/')
  }

  // 预设单词及其独热编码和词嵌入向量
  const words = [
    { name: '猫', oneHot: '100000', embedding: [0.6, 0.9, 0.1, 0.4, 0.7], position: { x: 100, y: 100 } },
    { name: '小猫', oneHot: '010000', embedding: [0.7, 0.8, 0.2, 0.3, 0.8], position: { x: 120, y: 120 } },
    { name: '狗', oneHot: '001000', embedding: [0.5, 0.7, 0.3, 0.5, 0.6], position: { x: 140, y: 110 } },
    { name: '房子', oneHot: '000100', embedding: [-0.2, 0.1, -0.5, 0.2, -0.3], position: { x: 200, y: 200 } },
    { name: '男人', oneHot: '000010', embedding: [0.1, -0.3, 0.4, -0.2, 0.2], position: { x: 250, y: 150 } },
    { name: '女人', oneHot: '000001', embedding: [-0.1, -0.4, 0.5, -0.1, 0.1], position: { x: 270, y: 160 } }
  ]

  // 处理单词选择
  const handleWordSelect = (word) => {
    setSelectedWord(word)
    setShow2DVisualization(false)
  }

  // 生成2D可视化
  const handleGenerate2D = () => {
    setIsAnimating(true)
    setVisualizationStep(0)

    // 模拟过程性动画 - 分步显示坐标轴、点、标签和连接线
    const animationSteps = [
      () => setVisualizationStep(1), // 显示坐标轴
      () => setVisualizationStep(2), // 显示点
      () => setVisualizationStep(3), // 显示标签
      () => setVisualizationStep(4)  // 显示连接线并完成
    ]

    animationSteps.forEach((stepFn, index) => {
      setTimeout(stepFn, 800 * (index + 1))
    })

    // 动画完成后设置最终状态
    setTimeout(() => {
      setIsAnimating(false)
      setShow2DVisualization(true)
    }, animationSteps.length * 800)
  }

  if (isLoading) {
    return (
      <div className="wordembedding-module1-container">
        <div className="wordembedding-header">
          <button
            className="wordembedding-back-btn"
            onClick={handlePrevModule}
          >
            ← 返回上一模块
          </button>
          <div className="wordembedding-header-text">
            <h1>词嵌入探索实验室</h1>
            <p>模块{moduleNumber}：词嵌入初体验 — 比One-Hot强在哪？</p>
          </div>
          <button
            className="wordembedding-next-btn"
            onClick={handleNextModule}
            disabled
          >
            下一个模块 →
          </button>
        </div>

        <div className="loading-container">
          <div className="loading-spinner"></div>
          <p>加载词嵌入基础知识...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="wordembedding-module1-container">
      {/* 头部导航 */}
      <div className="wordembedding-header">
        <button
          className="wordembedding-back-btn"
          onClick={handlePrevModule}
        >
          ← 返回上一模块
        </button>
        <div className="wordembedding-header-text">
          <h1>词嵌入探索实验室</h1>
          <p>模块{moduleNumber}：词嵌入初体验 — 比 One-Hot 编码强在哪？</p>
        </div>
        <button
          className="wordembedding-next-btn"
          onClick={handleNextModule}
        >
          下一个模块 →
        </button>
      </div>

      {/* 主内容区 - 左侧知识面板 */}
      <div className="wordembedding-main">
        <div className="module-layout">
          {/* 左侧知识面板 */}
          <div className="knowledge-panel">
            <div className="panel-title">
              <h2>概念导入</h2>
            </div>
            <div className="panel-content">
              <div className="concept-question">
                <h3>❓ 电脑怎么认识"猫"这个词？</h3>
                <p><span className="text-blue-highlight">在自然语言处理中，机器理解语言的前提是将文本转化为可计算的数学形式。</span>早期用 One-Hot 编码，现在用词嵌入 —— 它们的区别是什么？</p>
              </div>

              <div className="comparison-section">
                <h4>📊 两种表示方式对比：</h4>

                <div className="comparison-item">
                  <div className="item-title">One-Hot 编码</div>
                  <div className="item-content">
                    {selectedWord ? (
                      <div className="one-hot-display">
                        <div className="word">{selectedWord.name}</div>
                        <div className="arrow">→</div>
                        <div className="one-hot-code">[{selectedWord.oneHot.split('').join(',')}]</div>
                        <div className="note">给定词汇表大小为V，每个词用V维向量表示，仅对应位置为1，其余为0</div>
                        <div className="one-hot-pros-cons" style={{ marginTop: '4px' }}>
                          <div className="one-hot-pros" style={{ fontSize: '12px', color: '#34d399', fontWeight: '600', marginBottom: '2px' }}>✅ 优点：实现简单，每个词有唯一标识</div>
                          <div className="one-hot-cons" style={{ fontSize: '12px', color: '#f87171', fontWeight: '600' }}>❌ 缺点：高维稀疏，无法体现语义关系</div>
                        </div>
                      </div>
                    ) : (
                      <div className="placeholder">点击右侧单词查看One-Hot编码表示</div>
                    )}
                  </div>
                </div>

                <div className="comparison-item">
                  <div className="item-title">词嵌入</div>
                  <div className="item-content">
                    {selectedWord ? (
                      <div className="embedding-display">
                        <div className="word">{selectedWord.name}</div>
                        <div className="arrow">→</div>
                        <div className="vector-display">
                          {selectedWord.embedding.map((value, index) => (
                            <motion.div
                              key={index}
                              className="vector-dimension"
                              style={{
                                backgroundColor: `rgba(59, 130, 246, ${Math.abs(value) * 0.8 + 0.2})`,
                                height: `${Math.abs(value) * 100 + 20}px`
                              }}
                              initial={{ scale: 0.8, opacity: 0 }}
                              animate={{ scale: 1, opacity: 1 }}
                              transition={{ delay: index * 0.1 }}
                            >
                              {value.toFixed(1)}
                            </motion.div>
                          ))}
                        </div>
                        <div className="embedding-feature">
                          ✨ 高维向量，包含语义信息
                        </div>
                      </div>
                    ) : (
                      <div className="placeholder">点击右侧单词查看词嵌入表示</div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 中间交互演示区 */}
          <div className="demo-panel">
            <div className="panel-title">
              <h2>交互操作</h2>
            </div>
            <div className="panel-content">
              <div className="word-selection">
                <h4>👇 点击下方单词按钮</h4>
                <div className="word-buttons">
                  {words.map((word, index) => (
                    <motion.button
                      key={index}
                      className={`word-button ${selectedWord?.name === word.name ? 'selected' : ''}`}
                      onClick={() => handleWordSelect(word)}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      {word.name}
                    </motion.button>
                  ))}
                </div>

                {selectedWord && (
                  <motion.button
                    className="visualization-button"
                    onClick={handleGenerate2D}
                    disabled={isAnimating || show2DVisualization}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    {isAnimating ? '生成中...' : '点击生成 2D 分布图'}
                  </motion.button>
                )}
              </div>

              {/* 动画演示区域 */}
              <div className="animation-area">
                {(show2DVisualization || isAnimating) && (
                  <motion.div
                    className="visualization-container"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5 }}
                  >
                    <h4 className="visualization-title">词嵌入 2D 可视化</h4>
                    <div className="scatter-plot">
                      {/* 坐标轴 */}
                      <div className="plot-axes">
                        <motion.div
                          className="x-axis"
                          initial={{ scaleX: 0, opacity: 0 }}
                          animate={{
                            scaleX: visualizationStep >= 1 ? 1 : 0,
                            opacity: visualizationStep >= 1 ? 1 : 0
                          }}
                          transition={{ duration: 0.8 }}
                        >
                          <span>语义维度 1</span>
                        </motion.div>
                        <motion.div
                          className="y-axis"
                          initial={{ scaleY: 0, opacity: 0 }}
                          animate={{
                            scaleY: visualizationStep >= 1 ? 1 : 0,
                            opacity: visualizationStep >= 1 ? 1 : 0
                          }}
                          transition={{ duration: 0.8 }}
                        >
                          <span>语义维度 2</span>
                        </motion.div>
                      </div>

                      {/* 连接线 - 相似单词 */}
                      <svg className="connection-lines" width="100%" height="100%" viewBox="0 0 400 300" style={{ position: 'absolute', top: 0, left: 0 }}>
                        <motion.path
                          d={`M${words[0].position.x},${words[0].position.y} L${words[1].position.x},${words[1].position.y}`}
                          stroke="rgba(59, 130, 246, 0.6)"
                          strokeWidth="2"
                          strokeDasharray="5, 5"
                          fill="none"
                          initial={{ pathLength: 0, opacity: 0 }}
                          animate={{ pathLength: visualizationStep >= 3 ? 1 : 0, opacity: visualizationStep >= 3 ? 1 : 0 }}
                          transition={{ duration: 1 }}
                        />
                        <motion.path
                          d={`M${words[4].position.x},${words[4].position.y} L${words[5].position.x},${words[5].position.y}`}
                          stroke="rgba(59, 130, 246, 0.6)"
                          strokeWidth="2"
                          strokeDasharray="5, 5"
                          fill="none"
                          initial={{ pathLength: 0, opacity: 0 }}
                          animate={{ pathLength: visualizationStep >= 3 ? 1 : 0, opacity: visualizationStep >= 3 ? 1 : 0 }}
                          transition={{ delay: 0.2, duration: 1 }}
                        />
                      </svg>

                      {/* 单词点 */}
                      {words.map((word, index) => {
                        // 使用百分比而不是像素来定位，使其更具响应性
                        const leftPercent = (word.position.x / 400) * 100;
                        const topPercent = (word.position.y / 300) * 100;

                        return (
                          <motion.div
                            key={index}
                            className="word-point"
                            style={{
                              left: `${leftPercent}%`,
                              top: `${topPercent}%`
                            }}
                            initial={{ scale: 0, opacity: 0 }}
                            animate={{
                              scale: visualizationStep >= 2 ? 1 : 0,
                              opacity: visualizationStep >= 2 ? 1 : 0
                            }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                          >
                            <motion.div
                              className="point-circle"
                              initial={{ scale: 0 }}
                              animate={{ scale: visualizationStep >= 2 ? 1 : 0 }}
                              transition={{ duration: 0.5, delay: index * 0.1 }}
                            ></motion.div>
                            <motion.div
                              className="point-label"
                              initial={{ opacity: 0, y: 10 }}
                              animate={{ opacity: visualizationStep >= 3 ? 1 : 0, y: visualizationStep >= 3 ? 0 : 10 }}
                              transition={{ duration: 0.5, delay: 0.2 + index * 0.1 }}
                            >
                              {word.name}
                            </motion.div>
                          </motion.div>
                        );
                      })}
                    </div>

                    {/* 动画过程中的提示信息 */}
                    {visualizationStep > 0 && visualizationStep < 4 && (
                      <motion.div
                        className="animation-tooltip"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 20 }}
                        transition={{ duration: 0.5 }}
                      >
                        {visualizationStep === 1 && <span>🎯 构建语义空间坐标轴...</span>}
                        {visualizationStep === 2 && <span>✨ 放置单词点...</span>}
                        {visualizationStep === 3 && <span>🔤 添加单词标签...</span>}
                      </motion.div>
                    )}

                    {/* 最终提示信息 */}
                    <motion.div
                      className="insight-tooltip"
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: show2DVisualization ? 1 : 0, y: show2DVisualization ? 0 : 20 }}
                      transition={{ duration: 0.5 }}
                    >
                      <span className="tooltip-icon">💡</span>
                      <span>看！意思相近的词会靠在一起～</span>
                    </motion.div>
                  </motion.div>
                )}
              </div>
            </div>
          </div>

          {/* 右侧操作提示区 */}
          <div className="tips-panel">
            <div className="panel-title">
              <h2>知识巩固</h2>
            </div>
            <div className="panel-content">
              <div className="knowledge-check">
                <h4>🤔 小问题</h4>
                <p>点击「狗」和「猫」，它们在 2D 图上的距离近吗？为什么？</p>
              </div>

              <div className="summary-section">
                <h4>📝 总结</h4>
                <div className="summary-text">
                  <p className="one-hot-highlight">One-Hot 编码的局限性：高维稀疏（词汇量大时向量维度极高）、无语义信息（任意两个不同词的向量正交）、无法泛化（难以从已知词推断未知词的语义）。</p>
                  <p className="embedding-highlight" style={{ marginTop: '10px' }}>词嵌入的优势：向量稠密低维、捕捉语义相似性、支持泛化能力、适配深度学习框架 — 这就是词嵌入的神奇之处！</p>
                </div>
              </div>

              <div className="next-steps">
                <h4>🚀 下一步</h4>
                <p>初步认识了词嵌入的优势，想知道计算机如何通过Word2Vec的「猜词游戏」学会理解词语关系吗？下一个模块带你揭晓！</p>
                <div style={{ display: 'flex', gap: '12px', marginTop: '16px' }}>
                  <button
                    className="next-module-button"
                    onClick={() => navigate('/')}
                    style={{ backgroundColor: '#6b7280' }}
                  >🏠返回首页
                  </button>
                  <button
                    className="next-module-button"
                    onClick={handleNextModule}
                  >
                    前往下一个模块 →
                  </button>

                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default WordEmbeddingModule1