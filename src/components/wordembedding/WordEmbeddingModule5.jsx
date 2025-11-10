import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import './WordEmbeddingGlobalStyles.css'
import './WordEmbeddingModule5.css'

const WordEmbeddingModule5 = ({ moduleNumber = 5 }) => {
  const navigate = useNavigate()
  const [isLoading, setIsLoading] = useState(false)
  const [searchQuery, setSearchQuery] = useState('可爱的动物')
  const [isSearching, setIsSearching] = useState(false)
  const [searchResults, setSearchResults] = useState(null)
  const [selectedLabel, setSelectedLabel] = useState('动物类')
  const [isClassifying, setIsClassifying] = useState(false)
  const [classificationResults, setClassificationResults] = useState(null)
  // 添加状态变量跟踪当前选中的场景
  const [activeScenario, setActiveScenario] = useState('search') // 'search' 或 'classification'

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
    navigate('/')
  }

  const handlePrevModule = () => {
    navigate('/module4')
  }

  // 文档片段数据
  const documentFragments = [
    { id: 1, text: '猫是一种可爱的哺乳动物，喜欢吃鱼', relevance: 90 },
    { id: 2, text: '苹果是常见的水果，口感脆甜', relevance: 20 },
    { id: 3, text: '狗是人类的朋友，性格活泼', relevance: 85 },
    { id: 4, text: '桌子是家具，用于放置物品', relevance: 10 }
  ]

  // 分类测试句子
  const classificationSentences = [
    { id: 1, text: '猫很可爱', category: '动物类' },
    { id: 2, text: '狗很活泼', category: '动物类' },
    { id: 3, text: '苹果很甜', category: '水果类' }
  ]

  // OpenAI嵌入模型数据
  const embeddingModels = [
    { name: 'text-embedding-ada-002', chineseName: 'ada-002 模型（平衡性价比）', dimensions: 1536, price: '$0.0001 / 1K tokens' },
    { name: 'text-embedding-3-small', chineseName: '3-small 模型（轻量高效）', dimensions: 1536, price: '$0.00002 / 1K tokens' },
    { name: 'text-embedding-3-large', chineseName: '3-large 模型（性能更强）', dimensions: 3072, price: '$0.00012 / 1K tokens' }
  ]

  // 执行语义搜索
  const performSearch = () => {
    setIsSearching(true)

    // 模拟搜索动画
    setTimeout(() => {
      // 根据查询词动态调整相关性
      let dynamicResults = [...documentFragments].map(fragment => {
        // 简单的语义匹配逻辑（实际项目中应该使用真实的向量相似度计算）
        let relevance = fragment.relevance;

        // 首先重置所有相关性
        if (searchQuery.includes('水果')) {
          relevance = fragment.text.includes('苹果') ? 95 :
            fragment.text.includes('猫') || fragment.text.includes('狗') ? 20 : 10;
        } else if (searchQuery.includes('动物')) {
          relevance = fragment.text.includes('猫') || fragment.text.includes('狗') ? 90 :
            fragment.text.includes('苹果') ? 20 : 10;
        } else if (searchQuery.includes('家具')) {
          relevance = fragment.text.includes('桌子') ? 95 : 10;
        } else {
          // 默认情况下保持原始相关性
          relevance = fragment.relevance;
        }

        return { ...fragment, relevance };
      });

      // 按相关性排序结果
      const sortedResults = dynamicResults.sort((a, b) => b.relevance - a.relevance);

      setSearchResults(sortedResults)
      setIsSearching(false)
    }, 3000)
  }

  // 执行文本分类
  const performClassification = () => {
    setIsClassifying(true)

    // 模拟分类动画
    setTimeout(() => {
      setClassificationResults(classificationSentences)
      setIsClassifying(false)
    }, 2000)
  }

  // 重置搜索
  const resetSearch = () => {
    setSearchResults(null)
    setSearchQuery('可爱的动物')
  }

  // 重置分类
  const resetClassification = () => {
    setClassificationResults(null)
  }

  if (isLoading) {
    return (
      <div className="wordembedding-module5-container">
        <div className="wordembedding-header">
          <button
            className="wordembedding-back-btn"
            onClick={handlePrevModule}
          >
            ← 返回上一模块
          </button>
          <div className="wordembedding-header-text">
            <h1>词嵌入探索实验室</h1>
            <p>模块{moduleNumber}：嵌入大模型 — AI 怎么用它？</p>
          </div>
          <button
            className="wordembedding-next-btn"
            onClick={handleNextModule}
            disabled
          >
            完成学习 →
          </button>
        </div>

        <div className="loading-container">
          <div className="loading-spinner"></div>
          <p>加载嵌入应用实验...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="wordembedding-module5-container">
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
          <p>模块{moduleNumber}：嵌入大模型 — AI 怎么用它？</p>
        </div>
        <button
          className="wordembedding-next-btn"
          onClick={handleNextModule}
        >
          完成学习 →
        </button>
      </div>

      {/* 主内容区 */}
      <div className="wordembedding-main">
        <div className="module-layout">
          {/* 左侧知识面板 */}
          <div className="knowledge-panel">
            <div className="panel-title">
              <h2>概念导入</h2>
            </div>
            <div className="panel-content">
              <div className="concept-intro">
                <h3>🔍 AI 的语义理解桥梁</h3>
                <p>现在 AI 能精准搜资料、自动分类文章，背后都用词嵌入！比如 OpenAI 的嵌入模型，能把句子、段落变成向量～</p>
              </div>

              <div className="model-comparison">
                <h4>🤖 OpenAI 嵌入模型对比</h4>
                <div className="model-table">
                  <div className="model-header">
                    <div className="model-cell">模型名称</div>
                    <div className="model-cell">向量维度</div>
                  </div>
                  {embeddingModels.map((model, index) => (
                    <div key={index} className="model-row">
                      <div className="model-cell">
                        <span className="model-name">{model.chineseName}</span>
                      </div>
                      <div className="model-cell">
                        <span className="dimension">{model.dimensions}</span>
                        <span className="dimension-hint">（数字越大，信息越全）</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="application-scenarios">
                <h4>🚀 主要应用场景</h4>
                <div className="scenario-list">
                  <div className="scenario-item">
                    <div className="scenario-icon">🔎</div>
                    <div className="scenario-text">语义搜索</div>
                  </div>
                  <div className="scenario-item">
                    <div className="scenario-icon">📂</div>
                    <div className="scenario-text">文本分类</div>
                  </div>
                  <div className="scenario-item">
                    <div className="scenario-icon">💬</div>
                    <div className="scenario-text">问答系统</div>
                  </div>
                  <div className="scenario-item">
                    <div className="scenario-icon">📝</div>
                    <div className="scenario-text">文本摘要</div>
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
              {/* 应用场景选择器 */}
              <div className="scenario-selector">
                <h4>选择应用场景</h4>
                <div className="scenario-tabs">
                  <button
                    className={`scenario-tab ${activeScenario === 'search' ? 'active' : ''}`}
                    onClick={() => {
                      setActiveScenario('search')
                      setSearchResults(null)
                      setClassificationResults(null)
                    }}
                  >
                    场景 1：语义搜索
                  </button>
                  <button
                    className={`scenario-tab ${activeScenario === 'classification' ? 'active' : ''}`}
                    onClick={() => {
                      setActiveScenario('classification')
                      setSearchResults(null)
                      setClassificationResults(null)
                    }}
                  >
                    场景 2：文本分类
                  </button>
                </div>
              </div>

              {/* 场景选择器状态管理 */}
              <div className="scenario-state" style={{ display: 'none' }}>
                <span data-active="{activeScenario}"></span>
              </div>

              {/* 场景 1：语义搜索 */}
              {activeScenario === 'search' && (
                <div className="search-scenario">
                  <h4>🔍 语义搜索 — 找最相关的资料</h4>
                  <div className="search-input-area">
                    <input
                      type="text"
                      className="search-input"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="输入查询词，例如：可爱的动物"
                    />
                    <motion.button
                      className="search-button"
                      onClick={performSearch}
                      disabled={isSearching}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      开始搜索
                    </motion.button>
                  </div>

                  <div className="document-fragments">
                    <h5>文档片段：</h5>
                    {documentFragments.map((fragment) => (
                      <div key={fragment.id} className="fragment-item">
                        <span className="fragment-number">{fragment.id}.</span>
                        <span className="fragment-text">{fragment.text}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* 场景 2：文本分类 */}
              {activeScenario === 'classification' && (
                <div className="classification-scenario">
                  <h4>📂 文本分类 — 给文章贴标签</h4>
                  <div className="label-selection">
                    <h5>选择分类标签：</h5>
                    <div className="label-buttons">
                      {['动物类', '水果类'].map((label) => (
                        <motion.button
                          key={label}
                          className={`label-button ${selectedLabel === label ? 'active' : ''}`}
                          onClick={() => setSelectedLabel(label)}
                          disabled={isClassifying}
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                        >
                          {label}
                        </motion.button>
                      ))}
                    </div>
                  </div>

                  <motion.button
                    className="classify-button"
                    onClick={performClassification}
                    disabled={isClassifying || classificationResults}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    {isClassifying ? '分类中...' : '分类测试'}
                  </motion.button>
                </div>
              )}

              {/* 搜索动画 */}
              {isSearching && (
                <motion.div
                  className="animation-overlay"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  <motion.div className="search-animation">
                    <h4>语义搜索动画</h4>
                    <div className="animation-steps">
                      {[
                        { icon: '🔄', text: '向量转换：将查询词和文档转换为向量' },
                        { icon: '📏', text: '相似度计算：比较向量之间的距离' },
                        { icon: '🏆', text: '结果排序：按相似度高低排序' }
                      ].map((step, index) => (
                        <motion.div
                          key={index}
                          className="step"
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: 0.3 * index }}
                        >
                          <span className="step-icon">{step.icon}</span>
                          <span>{step.text}</span>
                        </motion.div>
                      ))}
                    </div>
                  </motion.div>
                </motion.div>
              )}

              {/* 分类动画 */}
              {isClassifying && (
                <motion.div
                  className="animation-overlay"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  <motion.div className="classification-animation">
                    <h4>文本分类动画</h4>
                    <div className="animation-steps">
                      {[
                        { icon: '🔄', text: '向量转换：将文本转换为向量' },
                        { icon: '🧠', text: '分类模型：识别文本类别' },
                        { icon: '🏷️', text: '贴标签：为文本添加正确分类' }
                      ].map((step, index) => (
                        <motion.div
                          key={index}
                          className="step"
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: 0.3 * index }}
                        >
                          <span className="step-icon">{step.icon}</span>
                          <span>{step.text}</span>
                        </motion.div>
                      ))}
                    </div>
                  </motion.div>
                </motion.div>
              )}

              {/* 搜索结果显示 */}
              {searchResults && (
                <motion.div
                  className="search-results"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5 }}
                >
                  <h4>🔍 搜索结果</h4>
                  <div className="results-container">
                    {searchResults.map((result, index) => (
                      <motion.div
                        key={result.id}
                        className="result-item"
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.2 * index }}
                      >
                        <div className="result-rank">{index + 1}</div>
                        <div className="result-content">
                          <div className="result-text">{result.text}</div>
                          <div className="result-relevance">
                            <div className="relevance-bar">
                              <motion.div
                                className="relevance-fill"
                                initial={{ width: 0 }}
                                animate={{ width: `${result.relevance}%` }}
                                transition={{ delay: 0.5 + index * 0.2, duration: 1 }}
                              ></motion.div>
                            </div>
                            <span className="relevance-text">相关度: {result.relevance}%</span>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                  <div className="result-insight">
                    <p className="insight-text">
                      💡 <strong>智能搜索原理：</strong>语义相似的内容会优先出现 — 这就是词嵌入的神奇力量！
                    </p>
                  </div>
                  <motion.button
                    className="reset-button"
                    onClick={resetSearch}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    重新搜索
                  </motion.button>
                </motion.div>
              )}

              {/* 分类结果显示 */}
              {classificationResults && (
                <motion.div
                  className="classification-results"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5 }}
                >
                  <h4>📂 分类结果</h4>
                  <div className="classification-container">
                    {classificationResults.map((sentence, index) => {
                      const isMatch = sentence.category === selectedLabel
                      return (
                        <motion.div
                          key={sentence.id}
                          className={`classification-item ${isMatch ? 'match' : 'no-match'}`}
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: 0.2 * index }}
                        >
                          <div className="sentence-text">{sentence.text}</div>
                          <div className="sentence-category">
                            <span className="category-label">{sentence.category}</span>
                            {isMatch && (
                              <motion.span
                                className="match-icon"
                                initial={{ scale: 0 }}
                                animate={{ scale: [0, 1.2, 1] }}
                                transition={{ delay: 0.8 + index * 0.2, duration: 0.5 }}
                              >
                                ✅
                              </motion.span>
                            )}
                          </div>
                        </motion.div>
                      )
                    })}
                  </div>
                  <motion.button
                    className="reset-button"
                    onClick={resetClassification}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    重新分类
                  </motion.button>
                </motion.div>
              )}
            </div>
          </div>

          {/* 右侧操作提示区 */}
          <div className="tips-panel">
            <div className="panel-title">
              <h2>知识巩固</h2>
            </div>
            <div className="panel-content">
              <div className="knowledge-check">
                <h4>🤔 小任务</h4>
                <p>试着输入查询词「好吃的水果」，看看哪些片段会被优先找到？</p>
              </div>

              <div className="key-concepts">
                <h4>💡 关键概念</h4>
                <div className="concept-list">
                  <div className="concept-item">
                    <h5>向量相似度</h5>
                    <p>向量之间的距离越近，表示语义越相似</p>
                  </div>
                  <div className="concept-item">
                    <h5>语义搜索</h5>
                    <p>通过比较查询向量与文档向量的相似度来排序结果</p>
                  </div>
                  <div className="concept-item">
                    <h5>文本分类</h5>
                    <p>利用向量特征将文本分配到预定义的类别</p>
                  </div>
                </div>
              </div>

              <div className="summary-section">
                <h4>📝 总结</h4>
                <div className="summary-text">
                  <p>词嵌入是 AI 理解文本的「桥梁」，搜索、分类、问答都离不开它～</p>
                  <p>通过将文本转换为高维向量，计算机能够捕捉文字背后的语义关系，实现更智能的文本处理功能。</p>
                </div>
              </div>

              <div className="experiment-completion">
                <div className="completion-badge">🎉</div>
                <h4>恭喜完成所有实验！</h4>
                <p>你已经了解了词嵌入的基本概念、模型原理和实际应用。</p>
                <button
                  className="finish-button"
                  onClick={handleNextModule}
                >
                  完成学习
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>



    </div>
  )
}

export default WordEmbeddingModule5