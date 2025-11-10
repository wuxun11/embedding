import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import './WordEmbeddingGlobalStyles.css'
import './WordEmbeddingModule2.css'

const WordEmbeddingModule2 = ({ moduleNumber = 2 }) => {
  const navigate = useNavigate()
  const [isLoading, setIsLoading] = useState(false)
  const [selectedExperiment, setSelectedExperiment] = useState('cbow') // 'cbow' 或 'skip-gram'
  const [userAnswer, setUserAnswer] = useState(null)
  const [isAnimating, setIsAnimating] = useState(false)
  const [isCorrect, setIsCorrect] = useState(null)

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
    navigate('/module3')
  }

  const handlePrevModule = () => {
    navigate('/module1')
  }

  // CBOW实验数据
  const cbowExperiment = {
    contextWords: ['我', '喜欢', '苹果', '和', '香蕉'],
    sentenceTemplate: '我喜欢____苹果和香蕉',
    centerWordPlaceholder: '____',
    candidates: ['吃', '听', '说'],
    correctAnswer: '吃',
    explanation: 'CBOW模型通过上下文词「我」「喜欢」「苹果」「和」「香蕉」，成功预测出中心词「吃」！'
  }

  // Skip-Gram实验数据
  const skipGramExperiment = {
    centerWord: '喜欢',
    sentenceTemplate: '我____喜欢____，因为它们超级可爱',
    contextPlaceholder1: '____',
    contextPlaceholder2: '____',
    candidates: ['特别 & 猫咪', '十分 & 看书', '尤其 & 睡觉'],
    correctAnswer: '特别 & 猫咪',
    explanation: 'Skip-Gram模型通过中心词「喜欢」，成功预测出上下文词「特别 & 猫咪」！'
  }

  // 处理验证答案
  const handleValidateAnswer = (answer) => {
    setUserAnswer(answer)
    setIsAnimating(true)

    // 判断答案是否正确
    const correct = selectedExperiment === 'cbow'
      ? answer === cbowExperiment.correctAnswer
      : answer === skipGramExperiment.correctAnswer

    // 模拟动画过程
    setTimeout(() => {
      setIsCorrect(correct)
      setIsAnimating(false)
    }, 3000)
  }

  // 重置实验
  const handleResetExperiment = () => {
    setUserAnswer(null)
    setIsCorrect(null)
  }

  // 切换实验类型
  const handleSwitchExperiment = (type) => {
    setSelectedExperiment(type)
    handleResetExperiment()
  }

  if (isLoading) {
    return (
      <div className="wordembedding-module2-container">
        <div className="wordembedding-header">
          <button
            className="wordembedding-back-btn"
            onClick={handlePrevModule}
          >
            ← 返回上一模块
          </button>
          <div className="wordembedding-header-text">
            <h1>词嵌入探索实验室</h1>
            <p>模块{moduleNumber}：Word2Vec的神奇猜词术 — 让电脑学会理解词语关系</p>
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
          <p>加载 Word2Vec 实验...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="wordembedding-module2-container">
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
          <p>模块{moduleNumber}：Word2Vec的神奇猜词术 — 让电脑学会理解词语关系</p>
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
              <div className="concept-analogy">
                <div className="concept-section what-is-word2vec">
                  <h3>❓ Word2Vec 是什么？</h3>
                  <p>Word2Vec是谷歌团队2013年发布的词嵌入工具。</p>
                  <p>主要包含了以下两种模型：</p>
                  <p>Skip-Gram(跳字模型)：根据目标词去预测周围词来训练得到词向量。</p>
                  <p>CBOW(连续词袋模型)：根据上下文来预测目标词来训练得到词向量。</p>
                </div>

                <div className="concept-section word2vec-analogy">
                  <h3>🤔 Word2Vec 就像「词语关系侦探」</h3>
                  <p style={{ color: '#e2e8f0', marginBottom: '8px' }}>想象你在玩填字游戏：</p>
                  <p style={{ color: '#93c5fd', marginBottom: '8px', paddingLeft: '16px' }}>🔍 一种是看到「我特别__猫咪」，你能猜出中间是「喜欢」或者是「讨厌」；</p>
                  <p style={{ color: '#93c5fd', paddingLeft: '16px' }}>🔮 另一种是看到「喜欢」，你能想到它常和「猫咪」「小狗」等词一起出现。</p>
                  <p>Word2Vec就是通过玩这样的游戏，学会了词语之间的关系！</p>
                </div>
              </div>

              <div className="model-structure">
                <h4>🧠 Word2Vec 神经网络结构</h4>

                <div className="network-diagram">
                  <div className="network-layer input-layer">
                    <div className="layer-title">输入层</div>
                    <div className="neurons">
                      {selectedExperiment === 'cbow' ? (
                        cbowExperiment.contextWords.map((word, index) => (
                          <div key={index} className="neuron">{word}</div>
                        ))
                      ) : (
                        <div className="neuron">{skipGramExperiment.centerWord}</div>
                      )}
                    </div>
                  </div>

                  <div className="network-connection">
                    <div className="connection-arrow">↓</div>
                    <div className="connection-label">权重矩阵</div>
                  </div>

                  <div className="network-layer hidden-layer">
                    <div className="layer-title">隐藏层（低维向量）</div>
                    <div className="hidden-vector">
                      <div className="vector-point"></div>
                      <div className="vector-point"></div>
                    </div>
                  </div>

                  <div className="network-connection">
                    <div className="connection-arrow">↓</div>
                  </div>

                  <div className="network-layer output-layer">
                    <div className="layer-title">输出层（预测词）</div>
                    <div className="neurons">
                      {selectedExperiment === 'cbow' ? (
                        cbowExperiment.candidates.map((word, index) => (
                          <motion.div
                            key={index}
                            className={`neuron ${userAnswer === word ? 'selected' : ''} ${isCorrect !== null && word === cbowExperiment.correctAnswer ? 'correct' : ''}`}
                            animate={{
                              opacity: isCorrect !== null ? (word === cbowExperiment.correctAnswer ? 1 : 0.3) : 1,
                              scale: isCorrect !== null && word === cbowExperiment.correctAnswer ? 1.1 : 1
                            }}
                            transition={{ duration: 0.5 }}
                          >
                            {word}
                          </motion.div>
                        ))
                      ) : (
                        skipGramExperiment.candidates.map((word, index) => {
                          // 解析候选答案中的两个词
                          const words = word.split(' & ');
                          return (
                            <motion.div
                              key={index}
                              className={`neuron ${userAnswer === word ? 'selected' : ''} ${isCorrect !== null && word === skipGramExperiment.correctAnswer ? 'correct vertical-text' : 'vertical-text'}`}
                              animate={{
                                opacity: isCorrect !== null ? (word === skipGramExperiment.correctAnswer ? 1 : 0.3) : 1,
                                scale: isCorrect !== null && word === skipGramExperiment.correctAnswer ? 1.1 : 1
                              }}
                              transition={{ duration: 0.5 }}
                            >
                              <div className="vertical-content">
                                <div className="vertical-item">{words[0]}</div>
                                <div className="vertical-item separator">&</div>
                                <div className="vertical-item">{words[1]}</div>
                              </div>
                            </motion.div>
                          );
                        })
                      )}
                    </div>
                  </div>
                </div>

                <div className="model-highlight">
                  <p className="highlight-text">✨ 核心秘密：经常在相似语境中出现的词，它们的意思也很相似！</p>
                  <p className="highlight-text">就像「苹果」和「香蕉」经常出现在「吃」「水果」等词旁边，所以它们的向量表示也会很接近。</p>
                </div>
              </div>
            </div>
          </div>

          {/* 中间交互演示区 */}
          <div className="demo-panel">
            <div className="panel-title">
              <div className="experiment-switch">
                <h2>交互操作</h2>
                <div className="switch-buttons">
                  <button
                    className={`switch-btn ${selectedExperiment === 'cbow' ? 'active' : ''}`}
                    onClick={() => handleSwitchExperiment('cbow')}
                  >
                    CBOW 实验
                  </button>
                  <button
                    className={`switch-btn ${selectedExperiment === 'skip-gram' ? 'active' : ''}`}
                    onClick={() => handleSwitchExperiment('skip-gram')}
                  >
                    Skip-Gram 实验
                  </button>
                </div>
              </div>
            </div>
            <div className="panel-content">
              {/* 句子框架显示 */}
              <div className="sentence-frame">
                <div className="frame-text">
                  {selectedExperiment === 'cbow' ? (
                    <div className="cbow-frame">
                      <span className="context-word">我喜欢</span>
                      <span className={`placeholder ${userAnswer ? 'answered' : ''}`}>
                        {userAnswer || cbowExperiment.centerWordPlaceholder}
                      </span>
                      <span className="context-word">苹果和香蕉</span>
                    </div>
                  ) : (
                    <div className="skip-gram-frame">
                      <span className="context-word">我</span>
                      <span className={`placeholder ${userAnswer ? 'answered_left answered' : ''}`}>
                        {userAnswer ? userAnswer.split(' & ')[0] : skipGramExperiment.contextPlaceholder1}
                      </span>
                      <span className="context-word">喜欢</span>
                      <span className={`placeholder ${userAnswer ? 'answered_right answered' : ''}`}>
                        {userAnswer ? userAnswer.split(' & ')[1] : skipGramExperiment.contextPlaceholder2}
                      </span>
                      <span className="context-word">，因为它们超级可爱</span>
                    </div>
                  )}
                </div>
              </div>

              {/* 候选词选择 */}
              <div className="answer-selection">
                <h4>👇 选择一个词组来完成句子</h4>
                <div className="candidate-buttons">
                  {selectedExperiment === 'cbow' ? (
                    cbowExperiment.candidates.map((candidate, index) => (
                      <motion.button
                        key={index}
                        className={`candidate-button ${userAnswer === candidate ? 'selected' : ''}`}
                        onClick={() => handleValidateAnswer(candidate)}
                        disabled={isAnimating}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                      >
                        {candidate}
                      </motion.button>
                    ))
                  ) : (
                    skipGramExperiment.candidates.map((candidate, index) => (
                      <motion.button
                        key={index}
                        className={`candidate-button ${userAnswer === candidate ? 'selected' : ''}`}
                        onClick={() => handleValidateAnswer(candidate)}
                        disabled={isAnimating}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                      >
                        {candidate}
                      </motion.button>
                    ))
                  )}
                </div>
              </div>

              {/* 动画演示区域和结果反馈，确保不同时显示 */}
              <div className="animation-area">
                {/* 动画演示 - 只在isAnimating为true时显示 */}
                {isAnimating && (
                  <motion.div
                    className="animation-overlay"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    style={{
                      top: '80px !important',  // 确保动画区域向下移动
                      position: 'relative',    // 修改为相对定位以避免覆盖
                      marginBottom: '20px',
                      zIndex: 100
                    }}
                  >
                    <motion.div className="animation-steps">
                      {selectedExperiment === 'cbow' ? (
                        [
                          { icon: '📥', text: '输入层：上下文词「我」「喜欢」「苹果」「和」「香蕉」' },
                          { icon: '🔄', text: '向量转换：通过权重矩阵' },
                          { icon: '🎯', text: '预测输出：找到最匹配的中心词「吃」' }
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
                        ))
                      ) : (
                        [
                          { icon: '📥', text: '输入层：中心词「喜欢」' },
                          { icon: '🔄', text: '向量转换：通过权重矩阵' },
                          { icon: '🎯', text: '预测输出：找到最匹配的上下文词「特别  猫咪」' }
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
                        ))
                      )}
                    </motion.div>
                  </motion.div>
                )}

                {/* 结果反馈 - 只在isCorrect不为null且isAnimating为false时显示 */}
                {isCorrect !== null && !isAnimating && (
                  <motion.div
                    className={`result-feedback ${isCorrect ? 'correct' : 'incorrect'}`}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                  >
                    <div className="feedback-icon">
                      {isCorrect ? '🎉' : '😕'}
                    </div>
                    <div className="feedback-message">
                      {isCorrect ? (
                        <>
                          <p>猜对啦！{selectedExperiment === 'cbow' ? cbowExperiment.explanation : skipGramExperiment.explanation}</p>
                        </>
                      ) : (
                        <>
                          <p>再试试？{selectedExperiment === 'cbow' ?
                            `上下文「我」「喜欢」「苹果」「和」「香蕉」更搭配哪个词？` :
                            `结合语境，中心词「${skipGramExperiment.centerWord}」更可能搭配哪个上下文词组合？`}</p>
                        </>
                      )}
                    </div>
                    {isCorrect && (
                      <motion.button
                        className="continue-button"
                        onClick={handleResetExperiment}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                      >
                        再玩一次
                      </motion.button>
                    )}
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
                <h4>🤔 小互动</h4>
                <p>如果中心词是「跑」，你觉得上下文可能是什么？（如「我」「很快」）</p>
                <div className="hint-text" style={{ marginTop: '8px', fontSize: '12px', color: '#666' }}>💡 提示：想想「跑」这个动作通常在什么场景下发生</div>
              </div>

              <div className="summary-section">
                <h4>📝 总结</h4>
                <div className="summary-text">
                  <p>Word2Vec 通过「猜词游戏」的方式，让电脑学会了词语之间的语义关系！</p>
                  <div className="model-difference">
                    <h5>两种模型的区别：</h5>
                    <ul>
                      <li><span className="model-name">CBOW：</span> 用周围词预测中心词</li>
                      <li><span className="model-name">Skip-Gram：</span> 用中心词预测周围词</li>
                    </ul>
                  </div>
                </div>
              </div>

              <div className="next-steps">
                <h4>🚀 下一步</h4>
                <p>理解了Word2Vec的猜词原理，接下来我们将通过可视化训练过程，直观感受词语如何从离散的文本逐渐映射到连续的向量空间！</p>
                <div style={{ display: 'flex', gap: '12px', marginTop: '16px' }}>
                  <button
                    className="next-module-button"
                    onClick={() => navigate('/')}
                    style={{ backgroundColor: '#6b7280' }}
                  >
                    🏠 返回首页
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

export default WordEmbeddingModule2