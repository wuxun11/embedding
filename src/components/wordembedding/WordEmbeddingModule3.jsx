import { useState, useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import './WordEmbeddingGlobalStyles.css'
import './WordEmbeddingModule3.css'

// 静态相似词查询结果数据
const staticSimilarityResults = {
  '国王': [
    { word: '王后', similarity: 0.8523 },
    { word: '男性', similarity: 0.6712 },
    { word: '女性', similarity: 0.5147 },
    { word: '是', similarity: 0.3268 },
    { word: '也', similarity: 0.2541 }
  ],
  '男性': [
    { word: '国王', similarity: 0.6712 },
    { word: '女性', similarity: 0.8934 },
    { word: '王后', similarity: 0.5234 },
    { word: '是', similarity: 0.3867 },
    { word: '也', similarity: 0.2974 }
  ],
  '王后': [
    { word: '国王', similarity: 0.8523 },
    { word: '女性', similarity: 0.7891 },
    { word: '男性', similarity: 0.5234 },
    { word: '是', similarity: 0.3456 },
    { word: '也', similarity: 0.2789 }
  ],
  '女性': [
    { word: '男性', similarity: 0.8934 },
    { word: '王后', similarity: 0.7891 },
    { word: '国王', similarity: 0.5147 },
    { word: '是', similarity: 0.4123 },
    { word: '也', similarity: 0.3056 }
  ],
  '苹果': [
    { word: '香蕉', similarity: 0.9123 },
    { word: '水果', similarity: 0.8456 },
    { word: '是', similarity: 0.4234 },
    { word: '也', similarity: 0.3678 },
    { word: '国王', similarity: 0.1234 }
  ],
  '香蕉': [
    { word: '苹果', similarity: 0.9123 },
    { word: '水果', similarity: 0.8765 },
    { word: '是', similarity: 0.4567 },
    { word: '也', similarity: 0.3987 },
    { word: '王后', similarity: 0.1456 }
  ],
  '水果': [
    { word: '香蕉', similarity: 0.8765 },
    { word: '苹果', similarity: 0.8456 },
    { word: '是', similarity: 0.5321 },
    { word: '也', similarity: 0.4765 },
    { word: '女性', similarity: 0.2134 }
  ],
  '是': [
    { word: '也', similarity: 0.9234 },
    { word: '水果', similarity: 0.5321 },
    { word: '香蕉', similarity: 0.4567 },
    { word: '苹果', similarity: 0.4234 },
    { word: '女性', similarity: 0.4123 }
  ],
  '也': [
    { word: '是', similarity: 0.9234 },
    { word: '水果', similarity: 0.4765 },
    { word: '香蕉', similarity: 0.3987 },
    { word: '苹果', similarity: 0.3678 },
    { word: '男性', similarity: 0.2974 }
  ]
};

// 静态词向量运算结果数据
const staticVectorOperations = {
  '国王-男性+女性': {
    operation: '国王 - 男性 + 女性',
    result: '王后',
    similarity: 0.9321
  }
}

// 模拟t-SNE降维函数
const simulateTSNE = (wordVectors, perplexity = 3.0) => {
  // 简单模拟：在实际项目中应使用真实的t-SNE库
  const positions = {}
  const words = Object.keys(wordVectors)
  const numWords = words.length

  // 为每个词分配一个二维坐标，确保集中在画布中心区域
  for (let i = 0; i < numWords; i++) {
    const word = words[i]
    // 基于向量值的简单映射，实际项目中应使用真实的降维算法
    const vec = wordVectors[word]
    let x = 0, y = 0
    for (let j = 0; j < vec.length; j++) {
      x += vec[j] * (j + 1)
      y += vec[j] * (j + 2)
    }
    // 归一化并添加一些随机因素，使分布更自然，同时确保集中在画布中心
    const centerX = 200 // 画布中心x坐标
    const centerY = 200 // 画布中心y坐标
    const spread = 120 // 分布范围
    x = centerX + (x / vec.length) * spread + (Math.random() - 0.5) * 40
    y = centerY + (y / vec.length) * spread + (Math.random() - 0.5) * 40
    positions[word] = { x: Math.floor(x), y: Math.floor(y) }
  }

  return positions
}

// 计算余弦相似度
const cosineSimilarity = (vecA, vecB) => {
  let dotProduct = 0
  let normA = 0
  let normB = 0

  for (let i = 0; i < vecA.length; i++) {
    dotProduct += vecA[i] * vecB[i]
    normA += vecA[i] * vecA[i]
    normB += vecB[i] * vecB[i]
  }

  return dotProduct / (Math.sqrt(normA) * Math.sqrt(normB))
}

// 初始化词向量
const initializeWordVectors = (vocabulary, embeddingDimension) => {
  const vectors = {}

  for (const word of vocabulary) {
    vectors[word] = []
    for (let i = 0; i < embeddingDimension; i++) {
      vectors[word].push((Math.random() - 0.5) * 0.1) // 小范围随机初始化
    }
  }

  return vectors
}

// 优化后的中文分词
const simpleChineseTokenize = (text) => {
  // 简单实现，实际项目中应使用专业分词库
  const punctuation = /[，。！？,.!?\s；；]/g
  const segments = text.split(punctuation).filter(segment => segment.trim().length > 0)

  // 处理每个片段，使用更智能的分词逻辑
  const tokens = []

  // 常见的中文词汇表，用于提高分词准确性
  const commonWords = new Set(['国王', '王后', '男性', '女性', '苹果', '香蕉', '水果'])

  for (let segment of segments) {
    if (!segment || segment.length === 0) continue;

    // 尝试匹配常见词汇
    let i = 0;
    while (i < segment.length) {
      let found = false;

      // 优先尝试三字词
      if (i <= segment.length - 3) {
        const threeCharWord = segment.substring(i, i + 3);
        if (commonWords.has(threeCharWord)) {
          tokens.push(threeCharWord);
          i += 3;
          found = true;
          continue;
        }
      }

      // 尝试二字词
      if (i <= segment.length - 2) {
        const twoCharWord = segment.substring(i, i + 2);
        if (commonWords.has(twoCharWord)) {
          tokens.push(twoCharWord);
          i += 2;
          found = true;
          continue;
        }
      }

      // 如果没有找到常见词汇，保留单字
      tokens.push(segment.charAt(i));
      i++;
    }
  }

  return tokens
}

const WordEmbeddingModule3 = ({ moduleNumber = 3 }) => {
  const navigate = useNavigate()
  const [isLoading, setIsLoading] = useState(false)

  // 控制区状态
  const [corpusInput, setCorpusInput] = useState('国王是男性，王后是女性；苹果是水果，香蕉也是水果')
  const [vocabulary, setVocabulary] = useState([])
  const [modelType, setModelType] = useState('skip-gram') // skip-gram 或 cbow
  const [windowSize, setWindowSize] = useState(2)
  const [embeddingDimension, setEmbeddingDimension] = useState(50)
  const [learningRate, setLearningRate] = useState(0.01)
  const [epochs, setEpochs] = useState(2)
  const [isTraining, setIsTraining] = useState(false)
  const [currentEpoch, setCurrentEpoch] = useState(0)
  const [trainingMode, setTrainingMode] = useState(null) // null, 'step', 'auto'
  const [isCorpusProcessed, setIsCorpusProcessed] = useState(false)

  // 训练数据状态
  const [wordVectors, setWordVectors] = useState({})
  const [tokenizedCorpus, setTokenizedCorpus] = useState([])
  const [trainingData, setTrainingData] = useState([])
  const [lossHistory, setLossHistory] = useState([])

  // 可视化状态
  const [vectorPositions, setVectorPositions] = useState({})
  const [currentContextWindow, setCurrentContextWindow] = useState(null)
  const [currentTrainingStep, setCurrentTrainingStep] = useState(0)
  const [totalProgress, setTotalProgress] = useState(0)

  // 结果验证状态
  const [similarityQuery, setSimilarityQuery] = useState('')
  const [similarityResults, setSimilarityResults] = useState([])
  const [vectorOperation, setVectorOperation] = useState({})
  const [operationResult, setOperationResult] = useState(null)

  // 画布引用
  const networkCanvasRef = useRef(null)
  const lossCanvasRef = useRef(null)
  const trainingAbortRef = useRef(false)

  // 模拟加载状态
  useEffect(() => {
    const loadResources = async () => {
      setIsLoading(true)
      // 模拟资源加载延迟
      await new Promise(resolve => setTimeout(resolve, 1000))
      // 移除自动调用tokenizeCorpus的代码，改为在用户点击"处理语料"按钮时调用
      setIsLoading(false)
    }

    loadResources()
  }, [moduleNumber])

  // 分词处理
  const tokenizeCorpus = (text) => {
    const tokens = simpleChineseTokenize(text)
    setTokenizedCorpus(tokens)

    // 提取词汇表（去重）
    const uniqueWords = [...new Set(tokens)]
    setVocabulary(uniqueWords)

    // 初始化词向量
    const initialVectors = initializeWordVectors(uniqueWords, embeddingDimension)
    setWordVectors(initialVectors)

    // 初始化向量位置
    const positions = simulateTSNE(initialVectors)
    setVectorPositions(positions)

    // 生成训练数据
    generateTrainingData(tokens, modelType, windowSize)

    // 设置语料已处理状态
    setIsCorpusProcessed(true)
  }

  // 当模型类型或窗口大小改变时，重新生成训练数据和重置相关状态
  useEffect(() => {
    if (tokenizedCorpus.length > 0) {
      // 重置训练状态
      setIsTraining(false)
      setCurrentEpoch(0)
      setCurrentTrainingStep(0)
      setLossHistory([])
      setTotalProgress(0)
      setCurrentContextWindow(null)

      // 重新初始化词向量
      const initialVectors = initializeWordVectors(vocabulary, embeddingDimension)
      setWordVectors(initialVectors)

      // 重新生成向量位置
      const positions = simulateTSNE(initialVectors)
      setVectorPositions(positions)

      // 重新生成训练数据
      generateTrainingData(tokenizedCorpus, modelType, windowSize)
    }
  }, [modelType, windowSize, tokenizedCorpus.length])

  // 生成训练数据
  const generateTrainingData = (tokens, model, window) => {
    const data = []

    for (let i = 0; i < tokens.length; i++) {
      const targetWord = tokens[i]

      if (model === 'skip-gram') {
        // Skip-gram: 目标词 -> 上下文词（携带索引，便于精准高亮）
        for (let j = -window; j <= window; j++) {
          if (j === 0 || i + j < 0 || i + j >= tokens.length) continue
          const contextWord = tokens[i + j]
          data.push({
            target: targetWord,
            context: contextWord,
            targetIndex: i,
            contextIndex: i + j
          })
        }
      } else {
        // CBOW: 上下文词 -> 目标词（携带索引数组，便于精准高亮）
        const contextWords = []
        const contextIndices = []
        for (let j = -window; j <= window; j++) {
          if (j === 0 || i + j < 0 || i + j >= tokens.length) continue
          contextWords.push(tokens[i + j])
          contextIndices.push(i + j)
        }
        if (contextWords.length > 0) {
          data.push({
            context: contextWords,
            target: targetWord,
            targetIndex: i,
            contextIndices
          })
        }
      }
    }

    setTrainingData(data)
  }

  // 模拟训练过程
  const simulateTraining = async (mode) => {
    trainingAbortRef.current = false
    setIsTraining(true)
    setTrainingMode(mode)
    setCurrentEpoch(0)
    setLossHistory([])
    setTotalProgress(0)

    let vectors = { ...wordVectors }
    let loss = 0
    let currentLossHistory = []

    for (let epoch = 0; epoch < epochs; epoch++) {
      if (trainingAbortRef.current) { break }
      if (mode === 'step' && epoch > currentEpoch) {
        break
      }

      loss = 0
      currentLossHistory = []

      for (let i = 0; i < trainingData.length; i++) {
        if (trainingAbortRef.current) { break }
        if (mode === 'step' && i > currentTrainingStep) {
          break
        }

        const example = trainingData[i]
        let currentLoss = 0

        if (modelType === 'skip-gram') {
          // 简化的Skip-gram训练逻辑
          const targetVector = vectors[example.target]
          const contextVector = vectors[example.context]

          // 计算预测概率（简化版）
          const similarity = cosineSimilarity(targetVector, contextVector)
          const probability = 1 / (1 + Math.exp(-similarity))

          // 计算误差和更新（简化版）
          const error = 1 - probability
          currentLoss += error * error

          // 更新词向量（简化的梯度下降）
          for (let j = 0; j < targetVector.length; j++) {
            const gradient = error * learningRate * contextVector[j]
            targetVector[j] += gradient
            contextVector[j] += gradient
          }
        } else {
          // 简化的CBOW训练逻辑
          const contextVectors = example.context.map(word => vectors[word])
          const targetVector = vectors[example.target]

          // 计算上下文向量的平均值
          const avgContextVector = Array(embeddingDimension).fill(0)
          contextVectors.forEach(vec => {
            for (let j = 0; j < vec.length; j++) {
              avgContextVector[j] += vec[j] / contextVectors.length
            }
          })

          // 计算预测概率（简化版）
          const similarity = cosineSimilarity(avgContextVector, targetVector)
          const probability = 1 / (1 + Math.exp(-similarity))

          // 计算误差和更新（简化版）
          const error = 1 - probability
          currentLoss += error * error

          // 更新目标词向量（简化的梯度下降）
          for (let j = 0; j < targetVector.length; j++) {
            const gradient = error * learningRate * avgContextVector[j]
            targetVector[j] += gradient

            // 同时更新所有上下文词向量
            contextVectors.forEach(vec => {
              vec[j] += gradient / contextVectors.length
            })
          }
        }

        loss += currentLoss
        currentLossHistory.push(loss / (i + 1))

        // 每1步就更新一次可视化，增加动画流畅度
        setWordVectors({ ...vectors })

        // 重新计算向量位置
        const positions = simulateTSNE(vectors)
        setVectorPositions(positions)

        // 绘制网络权重更新
        drawNetworkWeights(vectors, example)

        // 实时更新损失曲线
        drawLossCurve(currentLossHistory)

        // 先更新训练步骤
        setCurrentTrainingStep(i)

        // 使用不同的方式更新上下文窗口状态，确保每次都创建新对象
        const newContextWindow = {
          example: { ...example }, // 创建新对象以确保React检测到变化
          step: i,
          totalSteps: trainingData.length,
          timestamp: Date.now() // 添加时间戳确保每次状态都不同
        }

        // 强制更新上下文窗口状态
        setCurrentContextWindow(prev => ({ ...newContextWindow }))

        // 更新总体进度，确保平滑递增
        const newProgress = ((epoch * trainingData.length) + (i + 1)) / (epochs * trainingData.length)
        setTotalProgress(newProgress)

        if (mode === 'step') {
          await new Promise(resolve => setTimeout(resolve, 800))
          if (trainingAbortRef.current) { break }
          break
        } else if (mode === 'auto') {
          await new Promise(resolve => setTimeout(resolve, 200))
          if (trainingAbortRef.current) { break }
        }
      }

      // 记录本轮损失
      const avgLoss = loss / trainingData.length
      setLossHistory(prev => [...prev, avgLoss])

      // 在每轮结束时确保进度更新到该轮的完成状态
      const epochProgress = ((epoch + 1) * trainingData.length) / (epochs * trainingData.length)
      setTotalProgress(epochProgress)

      // 绘制最终损失曲线
      drawLossCurve(currentLossHistory)

      setCurrentEpoch(epoch)

      if (mode === 'step') {
        break
      } else if (mode === 'auto') {
        await new Promise(resolve => setTimeout(resolve, 1000))
        if (trainingAbortRef.current) { break }
      }
    }

    // 确保进度达到100%
    setTotalProgress(1)
    setIsTraining(false)
  }

  // 更新上下文窗口显示
  const updateContextWindow = (step) => {
    const example = trainingData[step]
    setCurrentContextWindow({
      example,
      step,
      totalSteps: trainingData.length
    })
  }

  // 绘制网络权重更新可视化
  const drawNetworkWeights = (vectors, example) => {
    const canvas = networkCanvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    canvas.width = 400
    canvas.height = 200

    // 清空画布
    ctx.clearRect(0, 0, canvas.width, canvas.height)

    // 绘制背景网格
    ctx.strokeStyle = 'rgba(59, 130, 246, 0.1)'
    ctx.lineWidth = 1
    for (let x = 0; x <= canvas.width; x += 20) {
      ctx.beginPath()
      ctx.moveTo(x, 0)
      ctx.lineTo(x, canvas.height)
      ctx.stroke()
    }
    for (let y = 0; y <= canvas.height; y += 20) {
      ctx.beginPath()
      ctx.moveTo(0, y)
      ctx.lineTo(canvas.width, y)
      ctx.stroke()
    }

    // 确保example存在
    if (!example) {
      // 绘制初始状态提示
      ctx.fillStyle = '#94a3b8'
      ctx.font = '14px Arial'
      ctx.textAlign = 'center'
      ctx.textBaseline = 'middle'
      ctx.fillText('开始训练后将显示权重更新过程', canvas.width / 2, canvas.height / 2)
      return
    }

    // 绘制简化的神经网络结构
    // 输入层（上下文词）
    if (modelType === 'skip-gram') {
      // Skip-gram: 一个输入节点（目标词）
      ctx.beginPath()
      ctx.arc(100, 100, 20, 0, 2 * Math.PI)
      ctx.fillStyle = '#3b82f6'
      ctx.fill()
      ctx.strokeStyle = '#93c5fd'
      ctx.lineWidth = 2
      ctx.stroke()
      ctx.fillStyle = '#ffffff'
      ctx.font = '12px Arial'
      ctx.textAlign = 'center'
      ctx.textBaseline = 'middle'
      ctx.fillText(example.target, 100, 100)

      // 隐藏层（嵌入向量）
      // 绘制嵌入层节点（简化表示）
      const hiddenNodeCount = 3
      const hiddenSpacing = 80 / (hiddenNodeCount - 1)
      for (let i = 0; i < hiddenNodeCount; i++) {
        const x = 200 - 40 + i * hiddenSpacing
        const y = 100
        ctx.beginPath()
        ctx.arc(x, y, 8, 0, 2 * Math.PI)
        ctx.fillStyle = '#6366f1'
        ctx.fill()
        ctx.strokeStyle = '#a5b4fc'
        ctx.lineWidth = 1
        ctx.stroke()
      }

      // 输出层（上下文词）
      ctx.beginPath()
      ctx.arc(300, 100, 20, 0, 2 * Math.PI)
      ctx.fillStyle = '#10b981'
      ctx.fill()
      ctx.strokeStyle = '#6ee7b7'
      ctx.lineWidth = 2
      ctx.stroke()
      ctx.fillStyle = '#ffffff'
      ctx.font = '12px Arial'
      ctx.fillText(example.context, 300, 100)

      // 连接线（权重）
      // 输入到隐藏层
      for (let i = 0; i < hiddenNodeCount; i++) {
        const x = 200 - 40 + i * hiddenSpacing
        ctx.beginPath()
        ctx.moveTo(120, 100)
        ctx.lineTo(x - 8, 100)
        ctx.strokeStyle = '#f59e0b'
        ctx.lineWidth = 2
        ctx.stroke()
      }

      // 隐藏到输出层
      for (let i = 0; i < hiddenNodeCount; i++) {
        const x = 200 - 40 + i * hiddenSpacing
        ctx.beginPath()
        ctx.moveTo(x + 8, 100)
        ctx.lineTo(280, 100)
        ctx.strokeStyle = '#f59e0b'
        ctx.lineWidth = 2
        ctx.stroke()
      }

      // 显示权重更新信息
      if (vectors && vectors[example.target] && vectors[example.context]) {
        const similarity = cosineSimilarity(vectors[example.target], vectors[example.context])
        ctx.fillStyle = '#6ee7b7'
        ctx.font = '11px Arial'
        ctx.textAlign = 'center'
        ctx.fillText(`相似度: ${similarity.toFixed(4)}`, canvas.width / 2, 180)
      }
    } else {
      // CBOW: 多个输入节点（上下文词）
      const contextWords = Array.isArray(example.context) ? example.context : [example.context]
      const inputSpacing = 160 / (contextWords.length + 1)

      // 隐藏层（嵌入向量）
      const hiddenNodeCount = 3
      const hiddenSpacing = 80 / (hiddenNodeCount - 1)

      for (let i = 0; i < contextWords.length; i++) {
        const x = 60 + (i + 1) * inputSpacing
        ctx.beginPath()
        ctx.arc(x, 100, 15, 0, 2 * Math.PI)
        ctx.fillStyle = '#3b82f6'
        ctx.fill()
        ctx.strokeStyle = '#93c5fd'
        ctx.lineWidth = 2
        ctx.stroke()
        ctx.fillStyle = '#ffffff'
        ctx.font = '10px Arial'
        ctx.textAlign = 'center'
        ctx.textBaseline = 'middle'
        ctx.fillText(contextWords[i], x, 100)

        // 连接到隐藏层
        for (let j = 0; j < hiddenNodeCount; j++) {
          const hiddenX = 200 - 40 + j * hiddenSpacing
          ctx.beginPath()
          ctx.moveTo(x + 15, 100)
          ctx.lineTo(hiddenX - 8, 100)
          ctx.strokeStyle = '#f59e0b'
          ctx.lineWidth = 1
          ctx.stroke()
        }
      }

      // 绘制隐藏层节点
      for (let j = 0; j < hiddenNodeCount; j++) {
        const hiddenX = 200 - 40 + j * hiddenSpacing
        ctx.beginPath()
        ctx.arc(hiddenX, 100, 8, 0, 2 * Math.PI)
        ctx.fillStyle = '#6366f1'
        ctx.fill()
        ctx.strokeStyle = '#a5b4fc'
        ctx.lineWidth = 1
        ctx.stroke()
      }

      // 输出层（目标词）
      ctx.beginPath()
      ctx.arc(300, 100, 20, 0, 2 * Math.PI)
      ctx.fillStyle = '#10b981'
      ctx.fill()
      ctx.strokeStyle = '#6ee7b7'
      ctx.lineWidth = 2
      ctx.stroke()
      ctx.fillStyle = '#ffffff'
      ctx.font = '12px Arial'
      ctx.fillText(example.target, 300, 100)

      // 隐藏层到输出层连接
      for (let j = 0; j < hiddenNodeCount; j++) {
        const hiddenX = 200 - 40 + j * hiddenSpacing
        ctx.beginPath()
        ctx.moveTo(hiddenX + 8, 100)
        ctx.lineTo(280, 100)
        ctx.strokeStyle = '#f59e0b'
        ctx.lineWidth = 2
        ctx.stroke()
      }
    }

    // 添加标题和说明
    // 已移除训练步骤显示
  }

  // 绘制损失曲线
  const drawLossCurve = (lossHistory) => {
    const canvas = lossCanvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    canvas.width = 400
    canvas.height = 150

    // 清空画布
    ctx.clearRect(0, 0, canvas.width, canvas.height)

    // 绘制背景网格
    ctx.strokeStyle = 'rgba(59, 130, 246, 0.1)'
    ctx.lineWidth = 1
    for (let x = 0; x <= canvas.width; x += 20) {
      ctx.beginPath()
      ctx.moveTo(x, 0)
      ctx.lineTo(x, canvas.height)
      ctx.stroke()
    }
    for (let y = 0; y <= canvas.height; y += 20) {
      ctx.beginPath()
      ctx.moveTo(0, y)
      ctx.lineTo(canvas.width, y)
      ctx.stroke()
    }

    if (lossHistory.length === 0) {
      // 绘制初始状态提示
      ctx.fillStyle = '#94a3b8'
      ctx.font = '14px Arial'
      ctx.textAlign = 'center'
      ctx.textBaseline = 'middle'
      ctx.fillText('开始训练后将显示损失曲线', canvas.width / 2, canvas.height / 2)
      return
    }

    // 绘制坐标轴
    ctx.strokeStyle = '#475569'
    ctx.lineWidth = 1
    ctx.beginPath()
    ctx.moveTo(50, 20)
    ctx.lineTo(50, 130)
    ctx.lineTo(380, 130)
    ctx.stroke()

    // 绘制标签
    ctx.fillStyle = '#94a3b8'
    ctx.font = '10px Arial'
    ctx.textAlign = 'center'
    ctx.fillText('损失值', 20, 70)
    ctx.save()
    ctx.translate(215, 145)
    ctx.rotate(Math.PI / 2)
    ctx.fillText('训练步数', 0, 0)
    ctx.restore()

    // 计算最大最小值
    const maxLoss = Math.max(...lossHistory)
    const minLoss = Math.min(...lossHistory)
    const range = maxLoss - minLoss || 1

    // 绘制损失曲线
    ctx.strokeStyle = '#3b82f6'
    ctx.lineWidth = 2
    ctx.beginPath()

    // 添加平滑动画效果的路径
    if (lossHistory.length > 1) {
      // 先移动到第一个点
      let x = 50 + (0 / (lossHistory.length - 1)) * 330
      let y = 130 - ((lossHistory[0] - minLoss) / range) * 110
      ctx.moveTo(x, y)

      // 使用贝塞尔曲线绘制平滑曲线
      for (let i = 1; i < lossHistory.length; i++) {
        const nextX = 50 + (i / (lossHistory.length - 1)) * 330
        const nextY = 130 - ((lossHistory[i] - minLoss) / range) * 110

        // 控制点位置（简单的线性插值）
        const cpX = (x + nextX) / 2

        ctx.quadraticCurveTo(cpX, y, nextX, nextY)

        x = nextX
        y = nextY
      }
    } else {
      // 只有一个点时
      const x = 50 + (0 / 1) * 330
      const y = 130 - ((lossHistory[0] - minLoss) / range) * 110
      ctx.beginPath()
      ctx.moveTo(x, y)
      ctx.lineTo(x, y)
    }

    ctx.stroke()

    // 绘制数据点
    lossHistory.forEach((loss, index) => {
      const x = 50 + (index / (lossHistory.length - 1)) * 330
      const y = 130 - ((loss - minLoss) / range) * 110

      // 绘制光晕效果
      ctx.beginPath()
      ctx.arc(x, y, 5, 0, 2 * Math.PI)
      ctx.fillStyle = 'rgba(59, 130, 246, 0.2)'
      ctx.fill()

      // 绘制数据点
      ctx.beginPath()
      ctx.arc(x, y, 3, 0, 2 * Math.PI)
      ctx.fillStyle = '#3b82f6'
      ctx.fill()

      // 绘制边框
      ctx.strokeStyle = '#93c5fd'
      ctx.lineWidth = 1
      ctx.stroke()
    })

    // 显示当前损失值和最小损失值
    const currentLoss = lossHistory[lossHistory.length - 1]
    ctx.fillStyle = '#e2e8f0'
    ctx.font = '11px Arial'
    ctx.textAlign = 'left'
    ctx.fillText(`当前损失: ${currentLoss.toFixed(6)}`, 60, 35)
    ctx.fillText(`最小损失: ${minLoss.toFixed(6)}`, 60, 50)
  }

  // 处理相似词查询
  const handleSimilaritySearch = (word) => {
    if (!word || !staticSimilarityResults[word]) {
      setSimilarityResults([])
      return
    }

    // 使用静态数据代替动态计算
    setSimilarityResults(staticSimilarityResults[word])
  }

  // 处理词向量运算
  const handleVectorOperation = (operation) => {
    // 简化版向量运算：A - B + C = ?
    const { wordA, wordB, wordC } = operation

    if (!wordA || !wordB || !wordC) {
      setOperationResult(null)
      return
    }

    // 构建操作键
    const operationKey = `${wordA}-${wordB}+${wordC}`

    // 使用静态数据代替动态计算
    if (staticVectorOperations[operationKey]) {
      setOperationResult(staticVectorOperations[operationKey])
    } else {
      // 如果没有对应的静态数据，则使用默认结果
      setOperationResult({
        operation: `${wordA} - ${wordB} + ${wordC}`,
        result: '未知',
        similarity: 0
      })
    }
  }

  const handleNextModule = () => {
    navigate('/module4')
  }

  const handlePrevModule = () => {
    navigate('/module2')
  }

  const handleCorpusChange = (e) => {
    setCorpusInput(e.target.value)
  }

  const handleCorpusSubmit = () => {
    tokenizeCorpus(corpusInput)
  }

  const handleStepTraining = () => {
    if (!isTraining) {
      // 重置上下文窗口，确保新的训练步骤能正确触发动画
      setCurrentContextWindow(null)
      // 延迟一小段时间再开始训练，确保状态更新生效
      setTimeout(() => {
        simulateTraining('step')
      }, 100)
    }
  }

  const handleAutoTraining = () => {
    if (!isTraining) {
      // 重置上下文窗口，确保新的训练步骤能正确触发动画
      setCurrentContextWindow(null)
      // 延迟一小段时间再开始训练，确保状态更新生效
      setTimeout(() => {
        simulateTraining('auto')
      }, 100)
    }
  }

  const handleStopTraining = () => {
    trainingAbortRef.current = true
    setIsTraining(false)
    setTrainingMode(null)
    setCurrentContextWindow(null)
  }

  if (isLoading) {
    return (
      <div className="wordembedding-module5-container">
        <div className="wordembedding-header">
          <button className="wordembedding-back-btn" onClick={handlePrevModule}>
            ← 返回上一模块
          </button>
          <div className="wordembedding-header-text">
            <h1>词嵌入探索实验室</h1>
            <p>模块{moduleNumber}：词嵌入训练模拟 — 从文本到向量的魔法之旅</p>
          </div>
          <button className="wordembedding-next-btn" onClick={handleNextModule} disabled>
            下一个模块 →
          </button>
        </div>

        <div className="loading-container">
          <div className="loading-spinner"></div>
          <p>加载词嵌入训练模拟器...</p>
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
          <p>模块{moduleNumber}：词嵌入训练模拟 — 从文本到向量的魔法之旅</p>
        </div>
        <button
          className="wordembedding-next-btn"
          onClick={handleNextModule}
        >
          下一个模块 →
        </button>
      </div>

      {/* 主内容区 */}
      <div className="wordembedding-main">
        {/* 左侧控制面板 */}
        <div className="control-panel">
          <div className="panel-title">
            <h2>训练控制</h2>
          </div>
          <div className="panel-content">
            {/* 语料输入 */}
            <div className="control-section">
              <h3>📝 语料选择/输入</h3>
              <textarea
                value={corpusInput}
                onChange={handleCorpusChange}
                placeholder="请输入或修改训练语料..."
                className="corpus-input"
              />
              <button
                className="corpus-submit-btn"
                onClick={handleCorpusSubmit}
              >
                处理语料
              </button>

              {/* 词汇表展示 */}
              <div className="vocabulary-section">
                {isCorpusProcessed && (
                  <>
                    <h4>📚 词汇表 ({vocabulary.length}个词)</h4>
                    <div className="vocabulary-list">
                      {vocabulary.map((word, index) => (
                        <span key={index} className="vocabulary-item">
                          {word}
                        </span>
                      ))}
                    </div>
                  </>
                )}
                {!isCorpusProcessed && (
                  <div className="vocabulary-placeholder">
                    <p>点击"处理语料"按钮开始处理文本</p>
                  </div>
                )}
              </div>
            </div>

            {/* 模型与超参数配置 */}
            <div className="control-section">
              <h3>⚙️ 模型与参数配置</h3>

              {/* 模型选择 */}
              <div className="parameter-group">
                <label>模型选择：</label>
                <select
                  value={modelType}
                  onChange={(e) => setModelType(e.target.value)}
                  className="model-select"
                  disabled={isTraining}
                >
                  <option value="skip-gram">Skip-gram (预测上下文)</option>
                  <option value="cbow">CBOW (用上下文预测目标词)</option>
                </select>
              </div>

              {/* 窗口大小 */}
              <div className="parameter-group">
                <label>窗口大小: {windowSize}</label>
                <input
                  type="range"
                  min="1"
                  max="5"
                  value={windowSize}
                  onChange={(e) => setWindowSize(Number(e.target.value))}
                  className="slider"
                  disabled={isTraining}
                />
                <span className="parameter-description">上下文包含前后几个词</span>
              </div>

              {/* 嵌入维度 */}
              <div className="parameter-group">
                <label>嵌入维度: {embeddingDimension}</label>
                <input
                  type="range"
                  min="10"
                  max="300"
                  step="10"
                  value={embeddingDimension}
                  onChange={(e) => setEmbeddingDimension(Number(e.target.value))}
                  className="slider"
                  disabled={isTraining}
                />
                <span className="parameter-description">词向量的维度</span>
              </div>

              {/* 学习率 */}
              <div className="parameter-group">
                <label>学习率: {learningRate}</label>
                <input
                  type="range"
                  min="0.001"
                  max="0.1"
                  step="0.001"
                  value={learningRate}
                  onChange={(e) => setLearningRate(Number(e.target.value))}
                  className="slider"
                  disabled={isTraining}
                />
                <span className="parameter-description">模拟梯度下降的步长</span>
              </div>

              {/* 迭代次数 */}
              <div className="parameter-group">
                <label>迭代次数: {epochs}</label>
                <input
                  type="range"
                  min="1"
                  max="20"
                  value={epochs}
                  onChange={(e) => setEpochs(Number(e.target.value))}
                  className="slider"
                  disabled={isTraining}
                />
                <span className="parameter-description">训练轮数</span>
              </div>

              {/* 训练按钮 */}
              <div className="training-controls">
                <button
                  className="step-training-btn"
                  onClick={handleStepTraining}
                  disabled={isTraining}
                >
                  单步训练
                </button>
                <button
                  className="auto-training-btn"
                  onClick={handleAutoTraining}
                  disabled={isTraining}
                >
                  自动训练
                </button>
                <button
                  className="stop-training-btn"
                  onClick={handleStopTraining}
                  disabled={!isTraining}
                >
                  停止训练
                </button>
              </div>

              {/* 训练进度条 */}
              {isTraining && (
                <div className="training-progress">
                  <div className="progress-label">
                    <span>训练进度:</span>
                    <span>{Math.round(totalProgress * 100)}%</span>
                  </div>
                  <div className="progress-bar">
                    <div
                      className="progress-fill"
                      style={{ width: `${totalProgress * 100}%` }}
                    />
                  </div>
                </div>
              )}

              {/* 训练状态 */}
              {isTraining && (
                <div className="training-status">
                  <p>训练中... 第 {currentEpoch + 1}/{epochs} 轮</p>
                  {currentContextWindow && (
                    <p>当前步骤: {currentContextWindow.step + 1}/{currentContextWindow.totalSteps}</p>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* 中间训练过程可视化区 */}
        <div className="visualization-panel">
          <div className="panel-title">
            <h2>训练过程可视化</h2>
          </div>
          <div className="panel-content">
            {/* 上下文窗口展示 */}
            <div className="visualization-section">
              <h3>🔄 上下文窗口</h3>
              <div className="context-window-container">
                {currentContextWindow ? (
                  <div className="context-window-display">
                    <div className="context-info">
                      <p><strong>当前训练对：</strong></p>
                      {modelType === 'skip-gram' ? (
                        <div>
                          <span className="word-box target-word">{currentContextWindow.example.target}</span>
                          <span className="arrow">→</span>
                          <span className="word-box context-word">{currentContextWindow.example.context}</span>
                        </div>
                      ) : (
                        <div>
                          <span className="word-box context-word">
                            {Array.isArray(currentContextWindow.example.context)
                              ? currentContextWindow.example.context.join(', ')
                              : currentContextWindow.example.context}
                          </span>
                          <span className="arrow">→</span>
                          <span className="word-box target-word">{currentContextWindow.example.target}</span>
                        </div>
                      )}
                    </div>
                    <div className="corpus-preview">
                      <p><strong>语料预览：</strong></p>
                      <div className="word-token-container">
                        {tokenizedCorpus.map((token, index) => {
                          // 精准高亮：基于训练样本携带的索引，而非字符串匹配
                          const targetIdx = currentContextWindow?.example?.targetIndex
                          const isTarget = typeof targetIdx === 'number' ? index === targetIdx : token === currentContextWindow.example.target

                          let isContext = false
                          if (modelType === 'skip-gram') {
                            const ctxIdx = currentContextWindow?.example?.contextIndex
                            isContext = typeof ctxIdx === 'number' ? index === ctxIdx : token === currentContextWindow.example.context
                          } else {
                            const ctxIndices = currentContextWindow?.example?.contextIndices
                            if (Array.isArray(ctxIndices)) {
                              isContext = ctxIndices.includes(index)
                            } else if (Array.isArray(currentContextWindow.example.context)) {
                              isContext = currentContextWindow.example.context.includes(token)
                            }
                          }

                          return (
                            <span
                              key={`${token}-${index}`}
                              className={`word-box ${isTarget ? 'target-word' : isContext ? 'context-word' : 'normal-token'}`}
                            >
                              {token}
                            </span>
                          )
                        })}
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="placeholder">点击开始训练以查看上下文窗口</div>
                )}
              </div>
            </div>

            {/* 词向量空间可视化 */}
            <div className="visualization-section">
              <h3>🌐 词向量空间分布 (降维至2D)</h3>
              <div className="vector-space-container">
                {Object.keys(vectorPositions).length > 0 ? (
                  <motion.div
                    className="vector-space"
                    layout
                  >
                    {Object.entries(vectorPositions).map(([word, position]) => (
                      <motion.div
                        key={word}
                        className="word-node"
                        initial={{ x: position.x, y: position.y }}
                        animate={{ x: position.x, y: position.y }}
                        transition={{ type: "spring", stiffness: 300, damping: 30 }}
                      >
                        <div className="word-node-circle"></div>
                        <span className="word-node-label">{word}</span>
                      </motion.div>
                    ))}
                  </motion.div>
                ) : (
                  <div className="placeholder">训练后将显示词向量空间分布</div>
                )}
              </div>
            </div>

            {/* 模型权重更新可视化 */}
            <div className="visualization-section">
              <h3>⚡ 模型权重更新</h3>
              <div className="network-visualization-container">
                <canvas ref={networkCanvasRef} className="network-canvas"></canvas>
              </div>
            </div>

            {/* 训练指标反馈 */}
            <div className="visualization-section">
              <h3>📈 训练损失曲线</h3>
              <div className="loss-curve-container">
                <canvas ref={lossCanvasRef} className="loss-canvas"></canvas>
              </div>
            </div>
          </div>
        </div>

        {/* 右侧结果验证区 */}
        <div className="validation-panel">
          <div className="panel-title">
            <h2>结果验证</h2>
          </div>
          <div className="panel-content">
            {/* 相似词查询 */}
            <div className="validation-section">
              <h3>🔍 相似词查询</h3>
              <div className="similarity-search-container">
                <select
                  value={similarityQuery}
                  onChange={(e) => {
                    setSimilarityQuery(e.target.value)
                    handleSimilaritySearch(e.target.value)
                  }}
                  className="similarity-search-select"
                  disabled={false}
                >
                  <option value="">选择一个词</option>
                  {vocabulary.map(word => (
                    <option key={word} value={word}>{word}</option>
                  ))}
                </select>

                {similarityResults.length > 0 && (
                  <div className="similarity-results">
                    <h4>Top 5 相似词：</h4>
                    <ul>
                      {similarityResults.map((result, index) => (
                        <li key={index} className="similarity-result-item">
                          <span className="result-word">{result.word}</span>
                          <span className="result-similarity">{result.similarity.toFixed(4)}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </div>

            {/* 词向量运算可视化 */}
            <div className="validation-section">
              <h3>🔢 词向量运算</h3>
              <div className="vector-operation-container">
                <div className="preset-operations">
                  <h4>预设运算示例：</h4>
                  <button
                    className="operation-btn"
                    onClick={() => handleVectorOperation({ wordA: '国王', wordB: '男性', wordC: '女性' })}
                    disabled={false}
                  >
                    国王 - 男性 + 女性 = ?
                  </button>

                </div>

                {operationResult && (
                  <div className="operation-result">
                    <h4>运算结果：</h4>
                    <p><strong>{operationResult.operation} ≈ {operationResult.result}</strong></p>
                    <p className="result-similarity">相似度: {operationResult.similarity.toFixed(4)}</p>
                  </div>
                )}
              </div>
            </div>

            {/* 词嵌入价值总结 */}
            <div className="validation-section">
              <h3>💡 词嵌入的核心价值</h3>
              <div className="embedding-value-summary">
                <ul>
                  <li className="value-item">
                    <span className="value-icon">✅</span>
                    <span className="value-text">语义相似的词在向量空间中距离更近</span>
                  </li>
                  <li className="value-item">
                    <span className="value-icon">✅</span>
                    <span className="value-text">通过向量运算可以捕捉类比关系</span>
                  </li>
                  <li className="value-item">
                    <span className="value-icon">✅</span>
                    <span className="value-text">低维密集表示，计算效率更高</span>
                  </li>
                  <li className="value-item">
                    <span className="value-icon">✅</span>
                    <span className="value-text">能更好地泛化到未见过的词汇组合</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* 前往下一个模块按钮 */}
            <div className="next-steps">
              <h4>🚀 下一步</h4>
              <p>体验了词嵌入的训练过程，想亲手编写代码实现词嵌入吗？下一个模块将通过完整案例代码，带你从0到1掌握词嵌入的实现流程！</p>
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
  )
}

export default WordEmbeddingModule3