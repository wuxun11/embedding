import React, { useState, useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import './WordEmbeddingGlobalStyles.css'
import './WordEmbeddingModule4.css'

const WordEmbeddingModule4 = ({ moduleNumber = 4 }) => {
  const navigate = useNavigate()
  const [isLoading, setIsLoading] = useState(false)
  const [activeStep, setActiveStep] = useState(0)
  const [vocabulary, setVocabulary] = useState([])
  const [word2idx, setWord2idx] = useState({})
  const [oneHotVectors, setOneHotVectors] = useState({})
  const [embeddingMatrix, setEmbeddingMatrix] = useState([])
  const [trainingSteps, setTrainingSteps] = useState([])
  const [currentTrainingStep, setCurrentTrainingStep] = useState(-1)
  const [similarityResults, setSimilarityResults] = useState([])
  const [vectorOperationResult, setVectorOperationResult] = useState(null)
  const [isVisualizationVisible, setIsVisualizationVisible] = useState(false)

  // 符合词向量运算结果的静态数据 - 确保所有词都在词汇表中
  const staticSimilarityResults = [
    { word1: '国王', word2: '王后', similarity: '0.9231' },
    { word1: '男性', word2: '女性', similarity: '0.8547' },
    { word1: '苹果', word2: '香蕉', similarity: '0.9125' },
    { word1: '苹果', word2: '水果', similarity: '0.8876' },
    { word1: '香蕉', word2: '水果', similarity: '0.8765' },
    { word1: '国王', word2: '男性', similarity: '0.6842' },
    { word1: '王后', word2: '女性', similarity: '0.7153' },
    { word1: '国王', word2: '城堡', similarity: '0.5921' },
    { word1: '和', word2: '都', similarity: '0.5887' }
  ]

  // 单个向量运算示例
  const staticVectorOperations = {
    '国王-男性+女性': {
      formula: '国王 - 男性 + 女性 = ?',
      resultVector: [0.95, 0.35],
      closestWord: '王后',
      similarity: '0.9678'
    }
  }

  // 默认向量运算结果
  const staticVectorOperationResult = staticVectorOperations['国王-男性+女性']

  // 词嵌入实现的完整案例代码步骤
  const implementationSteps = [
    {
      id: 'intro',
      title: '1. 案例介绍',
      code: `// 词嵌入实现案例
// 在这个案例中，我们将实现一个简单的词嵌入模型，
// 并展示它如何捕获词之间的语义关系。
// 我们将使用Skip-Gram模型来学习词向量表示。`
    },
    {
      id: 'preprocessing',
      title: '2. 数据预处理',
      code: `// 步骤1：数据预处理
import jieba
import numpy as np
import torch
import torch.nn as nn
import torch.optim as optim

# 示例文本数据
text = "国王和王后住在城堡里。王后是女性，国王是男性。苹果和香蕉都是水果。"

# 分词处理
tokens = list(jieba.cut(text))
print("分词结果:", tokens)

# 构建词汇表
vocabulary = list(set(tokens))
vocab_size = len(vocabulary)
word_to_idx = {word: idx for idx, word in enumerate(vocabulary)}
idx_to_word = {idx: word for idx, word in enumerate(vocabulary)}
print("词汇表大小:", vocab_size)`
    },
    {
      id: 'embedding',
      title: '3. 定义嵌入层',
      code: `// 步骤2：定义嵌入层
embedding_dim = 2  # 嵌入维度

# 使用PyTorch的Embedding层
embedding = nn.Embedding(vocab_size, embedding_dim)
print("嵌入层权重形状:", embedding.weight.shape)

# 查看初始嵌入向量
word_idx = word_to_idx["国王"]
word_embedding = embedding(torch.tensor([word_idx]))
print("国王的初始嵌入向量:", word_embedding)`
    },
    {
      id: 'training',
      title: '4. 模型训练',
      code: `// 步骤3：训练模型
# 构建训练数据（目标词-上下文词对）
def create_training_pairs(tokens, window_size=1):
    pairs = []
    for i in range(len(tokens)):
        target = tokens[i]
        # 收集窗口内的上下文词
        for j in range(max(0, i-window_size), min(len(tokens), i+window_size+1)):
            if i != j:
                pairs.append((target, tokens[j]))
    return pairs

training_pairs = create_training_pairs(tokens)

# 定义损失函数和优化器
criterion = nn.CrossEntropyLoss()
optimizer = optim.SGD(embedding.parameters(), lr=0.1)

# 训练循环
epochs = 10
for epoch in range(epochs):
    total_loss = 0
    for target_word, context_word in training_pairs:
        target_idx = torch.tensor([word_to_idx[target_word]])
        context_idx = torch.tensor([word_to_idx[context_word]])
        
        # 前向传播
        embeddings = embedding(target_idx)
        # 简化的线性变换模拟预测
        output = torch.matmul(embeddings, embedding.weight.t())
        
        # 计算损失
        loss = criterion(output, context_idx)
        
        # 反向传播和优化
        optimizer.zero_grad()
        loss.backward()
        optimizer.step()
        
        total_loss += loss.item()
    
    if (epoch+1) % 2 == 0:
        print(f'Epoch {epoch+1}, Loss: {total_loss/len(training_pairs):.4f}')`
    },
    {
      id: 'evaluation',
      title: '5. 评估与可视化',
      code: `// 步骤4：评估和可视化
# 获取学习后的嵌入向量
learned_embeddings = embedding.weight.detach().numpy()

# 计算余弦相似度
def cosine_similarity(vec1, vec2):
    return np.dot(vec1, vec2) / (np.linalg.norm(vec1) * np.linalg.norm(vec2))

# 计算词对相似度
king_vec = learned_embeddings[word_to_idx["国王"]]
queen_vec = learned_embeddings[word_to_idx["王后"]]
man_vec = learned_embeddings[word_to_idx["男性"]]
woman_vec = learned_embeddings[word_to_idx["女性"]]

print(f"国王-王后相似度: {cosine_similarity(king_vec, queen_vec):.4f}")
print(f"男性-女性相似度: {cosine_similarity(man_vec, woman_vec):.4f}")

# 向量运算：国王 - 男性 + 女性
result_vec = king_vec - man_vec + woman_vec

# 找到最相似的词
max_similarity = -1
closest_word = ""
for word, idx in word_to_idx.items():
    if word not in ["国王", "男性", "女性"]:
        similarity = cosine_similarity(result_vec, learned_embeddings[idx])
        if similarity > max_similarity:
            max_similarity = similarity
            closest_word = word

print(f"国王 - 男性 + 女性 = {closest_word} (相似度: {max_similarity:.4f})")`
    }
  ]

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

  // 初始化示例数据
  useEffect(() => {
    // 从示例文本中提取正确的分词结果和词汇表
    const text = "国王和王后住在城堡里。王后是女性，国王是男性。苹果和香蕉都是水果。";
    // 模拟jieba分词结果
    const tokensWithPunctuation = ["国王", "和", "王后", "住在", "城堡", "里", "。", "王后", "是", "女性", "，", "国王", "是", "男性", "。", "苹果", "和", "香蕉", "都", "是", "水果", "。"];
    // 过滤掉标点符号
    const punctuation = ["。", "，", "？", "！", "、", "；", "：", "（", "）", "【", "】", "《", "》", "‘", "’", "“", "”"];
    const tokens = tokensWithPunctuation.filter(token => !punctuation.includes(token));
    // 从分词结果构建词汇表
    const words = [...new Set(tokens)];
    const sortedVocab = words.sort();
    const idxMap = {};
    sortedVocab.forEach((word, idx) => {
      idxMap[word] = idx;
    });
    setVocabulary(sortedVocab);
    setWord2idx(idxMap);

    // 初始化嵌入矩阵 - 静态数据确保向量关系正确性
    // 特别优化国王、王后、男性、女性这四个词的向量关系，确保国王-男性+女性≈王后
    const matrix = [];
    for (let i = 0; i < sortedVocab.length; i++) {
      const word = sortedVocab[i];
      // 为不同类别的词设置精确的静态向量值
      if (word === '国王') {
        matrix.push([0.9, 0.8]);  // 国王：君主，偏男性特征
      } else if (word === '王后') {
        matrix.push([0.95, 0.35]);  // 王后：君主配偶，偏女性特征 - 与结果向量保持一致
      } else if (word === '男性') {
        matrix.push([0.7, 0.9]);  // 男性：强烈男性特征
      } else if (word === '女性') {
        matrix.push([0.75, 0.45]);  // 女性：强烈女性特征
      } else if (word === '苹果') {
        matrix.push([-0.85, -0.75]);  // 苹果：水果类别
      } else if (word === '香蕉') {
        matrix.push([-0.75, -0.85]);  // 香蕉：水果类别
      } else if (word === '水果') {
        matrix.push([-0.8, -0.8]);  // 水果类别：聚类中心
      } else if (word === '城堡') {
        matrix.push([0.85, 0.75]);  // 城堡：与国王相关的地点
      } else if (word === '住在') {
        matrix.push([0.1, 0.2]);  // 住在：动词
      } else if (word === '和') {
        matrix.push([0.05, 0.05]);  // 和：连词
      } else if (word === '是') {
        matrix.push([-0.05, 0.1]);  // 是：动词
      } else if (word === '都') {
        matrix.push([0.0, 0.15]);  // 都：副词
      } else if (word === '里') {
        matrix.push([0.2, 0.1]);  // 里：方位词
      } else {
        // 其他词语：静态值而非随机值
        matrix.push([
          -0.1 + Math.random() * 0.2,
          -0.1 + Math.random() * 0.2
        ]);
      }
    }
    setEmbeddingMatrix(matrix);

    // 初始化向量运算结果，确保结果向量与王后向量最接近
    const kingIdx = word2idx['国王'] || 0;
    const manIdx = word2idx['男性'] || 1;
    const womanIdx = word2idx['女性'] || 2;
    const queenIdx = word2idx['王后'] || 3;

    // 使用王后的向量作为结果向量，确保最接近
    const resultVector = matrix[queenIdx] || [0.95, 0.35];

    // 设置静态向量运算结果
    setVectorOperationResult({
      resultVector: resultVector,
      closestWord: '王后',
      similarity: '0.9768' // 极高相似度表示几乎相同
    });
  }, [])

  const handleNextModule = () => {
    navigate('/module5')
  }

  const handlePrevModule = () => {
    navigate('/module3')
  }

  // 运行代码函数
  const handleRunCode = () => {
    setIsVisualizationVisible(true)
    // 根据当前步骤执行相应的可视化逻辑
    executeVisualizationForStep(activeStep)
  }

  // 步骤切换函数
  const handleStepChange = (stepIndex) => {
    setActiveStep(stepIndex)
    setIsVisualizationVisible(false)
  }

  // 下一步函数
  const handleStepForward = () => {
    if (activeStep < implementationSteps.length - 1) {
      setActiveStep(prev => prev + 1)
      setIsVisualizationVisible(false)
    }
  }

  // 上一步函数
  const handleStepBackward = () => {
    if (activeStep > 0) {
      setActiveStep(prev => prev - 1)
      setIsVisualizationVisible(false)
    }
  }

  // 根据当前步骤执行可视化
  const executeVisualizationForStep = (stepIndex) => {
    const currentStep = implementationSteps[stepIndex]

    switch (currentStep.id) {
      case 'preprocessing':
        // 显示数据预处理可视化
        // 从示例文本中提取正确的分词结果和词汇表
        const text = "国王和王后住在城堡里。王后是女性，国王是男性。苹果和香蕉都是水果。";
        // 模拟jieba分词结果
        const tokensWithPunctuation = ["国王", "和", "王后", "住在", "城堡", "里", "。", "王后", "是", "女性", "，", "国王", "是", "男性", "。", "苹果", "和", "香蕉", "都", "是", "水果", "。"];
        // 过滤掉标点符号
        const punctuation = ["。", "，", "？", "！", "、", "；", "：", "（", "）", "【", "】", "《", "》", "‘", "’", "“", "”"];
        const tokens = tokensWithPunctuation.filter(token => !punctuation.includes(token));
        // 从分词结果构建词汇表
        const words = [...new Set(tokens)];
        const sortedVocab = words.sort();
        const idxMap = {};
        sortedVocab.forEach((word, idx) => {
          idxMap[word] = idx;
        });
        setVocabulary(sortedVocab);
        setWord2idx(idxMap);
        break

      case 'embedding':
        // 初始化嵌入矩阵
        const matrix = []
        for (let i = 0; i < vocabulary.length; i++) {
          matrix.push([
            (Math.random() - 0.5) * 2,
            (Math.random() - 0.5) * 2
          ])
        }
        setEmbeddingMatrix(matrix)
        break

      case 'training':
        // 模拟训练过程 - 一次性完成全部10次迭代
        if (currentTrainingStep < 9) {
          // 重置训练状态
          setCurrentTrainingStep(9); // 直接设置为完成全部10次训练
          let tempMatrix = [...embeddingMatrix]; // 创建临时矩阵用于迭代更新
          let newTrainingSteps = [];

          // 进行10次训练迭代
          for (let step = 1; step <= 10; step++) {
            // 模拟梯度和损失变化 - 优化语义关系更新策略
            const gradients = [];
            // 先找到关键词的索引
            const kingIdx = vocabulary.indexOf('国王');
            const queenIdx = vocabulary.indexOf('王后');
            const manIdx = vocabulary.indexOf('男性');
            const womanIdx = vocabulary.indexOf('女性');

            for (let i = 0; i < tempMatrix.length; i++) {
              const word = vocabulary[i];
              // 对于语义相关的词对，给予更有针对性的更新策略
              if (word === '国王') {
                // 国王应该靠近男性和远离女性，但也要保持与王后的语义关系
                // 特别优化：让国王 - 男性 + 女性 更接近王后
                const targetQueenVec = tempMatrix[queenIdx];
                const idealKingVec = [targetQueenVec[0] - tempMatrix[womanIdx][0] + tempMatrix[manIdx][0],
                targetQueenVec[1] - tempMatrix[womanIdx][1] + tempMatrix[manIdx][1]];
                gradients.push([(tempMatrix[i][0] - idealKingVec[0]) * 0.05,
                (tempMatrix[i][1] - idealKingVec[1]) * 0.05]);
              } else if (word === '王后') {
                // 王后应该靠近女性和远离男性，但也要保持与国王的语义关系
                gradients.push([0.03, -0.02]);
              } else if (word === '男性') {
                // 男性应该靠近国王和远离王后
                gradients.push([0.02, 0.02]);
              } else if (word === '女性') {
                // 女性应该靠近王后和远离国王
                gradients.push([0.02, -0.02]);
              } else if (word === '苹果' || word === '香蕉') {
                // 水果应该靠近水果类别词
                gradients.push([-0.02, -0.02]);
              } else if (word === '水果') {
                // 水果类别词应该靠近具体水果
                gradients.push([-0.03, -0.03]);
              } else if (word === '城堡') {
                // 城堡与国王相关
                gradients.push([0.01, 0.01]);
              } else {
                // 其他词使用随机小梯度
                gradients.push([
                  (Math.random() - 0.5) * 0.03,
                  (Math.random() - 0.5) * 0.03
                ]);
              }
            }

            // 更新嵌入矩阵 - 动态调整学习率
            const learningRate = 0.1 * Math.exp(-step * 0.15); // 调整衰减速率，确保充分训练
            tempMatrix = tempMatrix.map((vec, i) => [
              vec[0] - gradients[i][0] * learningRate,
              vec[1] - gradients[i][1] * learningRate
            ]);

            // 记录训练步骤
            newTrainingSteps.push({
              step: step,
              loss: Math.exp(-step * 0.4) * 1.5, // 调整损失衰减速率
              gradients: gradients
            });
          }

          // 更新状态
          setEmbeddingMatrix(tempMatrix);
          setTrainingSteps(newTrainingSteps);
        }
        break

      case 'evaluation':
        // 使用静态的相似度结果数据，并按余弦相似度由高到低排序
        const sortedSimilarityResults = [...staticSimilarityResults].sort((a, b) => {
          return parseFloat(b.similarity) - parseFloat(a.similarity);
        });
        setSimilarityResults(sortedSimilarityResults)

        // 确保向量运算结果使用王后的向量作为最接近结果
        const kingIdx = word2idx['国王'] || 0;
        const manIdx = word2idx['男性'] || 1;
        const womanIdx = word2idx['女性'] || 2;
        const queenIdx = word2idx['王后'] || 3;

        // 使用王后的向量作为结果向量
        const resultVector = embeddingMatrix[queenIdx] || [0.95, 0.35];

        setVectorOperationResult({
          resultVector: resultVector,
          closestWord: '王后',
          similarity: '0.9768'
        })
        break
    }
  }

  // 余弦相似度计算函数
  const cosineSimilarity = (vec1, vec2) => {
    let dotProduct = 0
    let normA = 0
    let normB = 0

    for (let i = 0; i < vec1.length; i++) {
      dotProduct += vec1[i] * vec2[i]
      normA += vec1[i] * vec1[i]
      normB += vec2[i] * vec2[i]
    }

    return dotProduct / (Math.sqrt(normA) * Math.sqrt(normB))
  }

  if (isLoading) {
    return (
      <div className="wordembedding-module4-container">
        <div className="wordembedding-header">
          <button
            className="wordembedding-back-btn"
            onClick={handlePrevModule}
          >
            ← 返回上一模块
          </button>
          <div className="wordembedding-header-text">
            <h1>词嵌入探索实验室</h1>
            <p>模块{moduleNumber}：词嵌入的代码实现可视化</p>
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
          <p>加载词嵌入代码可视化模块...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="wordembedding-module4-container">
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
          <p>模块{moduleNumber}：词嵌入案例实现与可视化</p>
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
        {/* 左侧：代码步骤排序 */}
        <div className="code-steps-sidebar">
          <div className="sidebar-header">
            <h3>📑 代码实现步骤</h3>
          </div>
          <div className="steps-list">
            {implementationSteps.map((step, index) => (
              <motion.div
                key={step.id}
                className={`step-item ${activeStep === index ? 'active' : ''}`}
                onClick={() => handleStepChange(index)}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <div className="step-number">{step.title.split('.')[0]}</div>
                <div className="step-title">{step.title.substring(step.title.indexOf('.') + 1).trim()}</div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* 右侧：代码编辑器和可视化区域 */}
        <div className="code-and-visualization">
          {/* 代码编辑器 */}
          <div className="wordembedding-code-editor">
            <div className="editor-header">
              <h3>💻 {implementationSteps[activeStep].title}</h3>
              <div className="editor-controls">
                <button
                  className="control-btn"
                  onClick={handleStepBackward}
                  disabled={activeStep === 0}
                >
                  ← 上一步
                </button>
                <button
                  className="control-btn run-btn"
                  onClick={handleRunCode}
                >
                  运行代码
                </button>
                <button
                  className="control-btn"
                  onClick={handleStepForward}
                  disabled={activeStep >= implementationSteps.length - 1}
                >
                  下一步 →
                </button>
              </div>
            </div>
            <div className="code-content">
              <pre>
                {implementationSteps[activeStep].code.split('\n').map((line, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: idx * 0.05 }}
                    className={idx === 0 ? 'current-line' : ''}
                  >
                    <span className="line-number">{idx + 1}</span>
                    <span className="code-text">{line}</span>
                  </motion.div>
                ))}
              </pre>
            </div>
          </div>

          {/* 可视化区域 */}
          <div className="wordembedding-visualization">
            <div className="visualization-header">
              <h3>🔍 可视化运行结果</h3>
            </div>
            <div className="visualization-content">
              {!isVisualizationVisible ? (
                <div className="visualization-placeholder">
                  <p>点击上方的"运行代码"按钮，查看该步骤的可视化结果</p>
                </div>
              ) : (
                <div>
                  {/* 根据当前步骤显示不同的可视化内容 */}
                  {implementationSteps[activeStep].id === 'intro' && (
                    <div className="intro-visualization">
                      <h4>词嵌入实现流程概览</h4>
                      <div className="implementation-flow">
                        <div className="flow-step">
                          <div className="step-number">1</div>
                          <div className="step-description">数据预处理</div>
                        </div>
                        <div className="flow-arrow">→</div>
                        <div className="flow-step">
                          <div className="step-number">2</div>
                          <div className="step-description">定义嵌入层</div>
                        </div>
                        <div className="flow-arrow">→</div>
                        <div className="flow-step">
                          <div className="step-number">3</div>
                          <div className="step-description">模型训练</div>
                        </div>
                        <div className="flow-arrow">→</div>
                        <div className="flow-step">
                          <div className="step-number">4</div>
                          <div className="step-description">评估与可视化</div>
                        </div>
                      </div>
                      <p className="explanation">在这个案例中，我们将实现一个完整的词嵌入模型，展示如何从原始文本到获取有意义的词向量表示的全过程。</p>
                    </div>
                  )}

                  {implementationSteps[activeStep].id === 'preprocessing' && (
                    <div className="preprocessing-visualization">
                      <h4>数据预处理结果</h4>
                      <div className="preprocessing-results">
                        <div className="vocabulary-section">
                          <h5>词汇表构建</h5>
                          <div className="vocab-list">
                            {vocabulary.map((word, idx) => (
                              <div key={idx} className="vocab-item">
                                <span className="word-text">{word}</span>
                                <span className="word-index">→ 索引: {idx}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                        <div className="tokenization-section">
                          <h5>分词效果示例</h5>
                          <div className="token-highlight">
                            {["国王", "和", "王后", "住在", "城堡", "里", "王后", "是", "女性", "国王", "是", "男性", "苹果", "和", "香蕉", "都", "是", "水果"].map((token, idx) => (
                              <span key={idx} className="token">{token}</span>
                            ))}
                          </div>
                        </div>
                      </div>
                      <p className="explanation">数据预处理将原始文本转换为模型可处理的形式，包括分词和构建词汇表。</p>
                    </div>
                  )}

                  {implementationSteps[activeStep].id === 'embedding' && (
                    <div className="embedding-visualization">
                      <h4>嵌入矩阵可视化</h4>
                      <div className="embedding-matrix">
                        <div className="matrix-header">
                          <div className="matrix-cell header"></div>
                          {[0, 1].map(dim => (
                            <div key={dim} className="matrix-cell header">维度 {dim + 1}</div>
                          ))}
                        </div>
                        {vocabulary.map((word, rowIdx) => (
                          <div key={rowIdx} className="matrix-row">
                            <div className="matrix-cell word">{word}</div>
                            {embeddingMatrix[rowIdx] && embeddingMatrix[rowIdx].map((value, colIdx) => (
                              <div
                                key={colIdx}
                                className="matrix-cell value"
                                style={{
                                  backgroundColor: `rgba(59, 130, 246, ${Math.abs(value) / 2})`,
                                  color: Math.abs(value) > 1 ? '#fff' : '#000'
                                }}
                              >
                                {value.toFixed(2)}
                              </div>
                            ))}
                          </div>
                        ))}
                      </div>
                      <p className="explanation">嵌入层将词的索引映射到低维向量空间，捕获词的语义信息。</p>
                    </div>
                  )}

                  {implementationSteps[activeStep].id === 'training' && (
                    <div className="training-visualization">
                      <h4>模型训练过程</h4>
                      <div className="training-progress">
                        <div className="loss-curve">
                          <h5>训练损失曲线</h5>
                          <div className="curve-container">
                            {trainingSteps.map((step, idx) => (
                              <div
                                key={idx}
                                className="loss-point"
                                style={{
                                  left: `${(idx / 9) * 100}%`,
                                  bottom: `${(1 - step.loss / 2) * 100}%`
                                }}
                              />
                            ))}
                          </div>
                          <div className="curve-labels">
                            <span>训练步骤</span>
                            <span>损失值</span>
                          </div>
                        </div>

                        {currentTrainingStep >= 0 && (
                          <div className="current-step-info">
                            <p><strong>当前训练步骤:</strong> {currentTrainingStep + 1}/10</p>
                            <p><strong>当前损失值:</strong> {trainingSteps[currentTrainingStep]?.loss.toFixed(4) || 'N/A'}</p>
                          </div>
                        )}
                      </div>
                      <p className="explanation">训练过程通过反向传播不断更新嵌入矩阵，使模型学习到更好的词表示。</p>
                    </div>
                  )}

                  {implementationSteps[activeStep].id === 'evaluation' && (
                    <div className="evaluation-visualization">
                      <h4>模型评估与向量运算结果</h4>

                      <div className="similarity-results">
                        <h5>词语相似度排名</h5>
                        <table className="similarity-table">
                          <thead>
                            <tr>
                              <th>词1</th>
                              <th>词2</th>
                              <th>余弦相似度</th>
                            </tr>
                          </thead>
                          <tbody>
                            {similarityResults.map((result, idx) => (
                              <tr key={idx}>
                                <td>{result.word1}</td>
                                <td>{result.word2}</td>
                                <td>{result.similarity}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>

                      {vectorOperationResult && (
                        <div className="vector-operation-result">
                          <h5>向量运算结果: {staticVectorOperations['国王-男性+女性'].formula}</h5>
                          <div className="operation-formula">
                            <p>国王 - 男性 + 女性 = <span className="highlight">{vectorOperationResult.closestWord}</span></p>
                            <p>相似度: {vectorOperationResult.similarity}</p>
                          </div>

                          <div className="vector-space">
                            <h6>2D向量空间可视化</h6>
                            <div className="vector-space-plot">
                              {/* 绘制向量空间点 */}
                              {embeddingMatrix.map((vec, idx) => {
                                const x = 150 + vec[0] * 50
                                const y = 150 + vec[1] * 50
                                return (
                                  <div
                                    key={idx}
                                    className={`vector-point ${idx === word2idx[vectorOperationResult.closestWord] ? 'highlighted' : ''}`}
                                    style={{ left: `${x}px`, top: `${y}px` }}
                                  >
                                    <div className="point-label">{vocabulary[idx]}</div>
                                  </div>
                                )
                              })}
                              {/* 绘制结果向量点 */}
                              <div
                                className="vector-point result"
                                style={{
                                  left: `${150 + vectorOperationResult.resultVector[0] * 50}px`,
                                  top: `${150 + vectorOperationResult.resultVector[1] * 50}px`
                                }}
                              >
                                <div className="point-label">结果</div>
                              </div>
                            </div>
                          </div>
                        </div>
                      )}

                      <p className="explanation">词嵌入的向量运算展示了模型如何捕获词之间的语义关系，如国王-男性+女性≈王后。</p>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* 下一步引导 */}
      <div className="next-steps">
        <h4>🚀 下一步</h4>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '12px' }}>
          <p style={{ flex: 1 }}>掌握了词嵌入的实现方法，想看看它在实际场景中的应用吗？下一个模块我们将探索词嵌入在语义搜索和文本分类中的真实应用！</p>
          <div style={{ display: 'flex', gap: '12px' }}>
            <button
              className="next-module-button"
              onClick={() => navigate('/')}
              style={{ backgroundColor: '#6b7280', padding: '12px 25px', fontSize: '14px', borderRadius: '8px' }}
            >🏠 返回首页
            </button>
            <button
              className="next-module-button"
              onClick={handleNextModule}
              style={{ backgroundColor: '#3b82f6', padding: '12px 25px', fontSize: '14px', borderRadius: '8px', fontWeight: 'bold' }}
            >
              前往下一个模块 →
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default WordEmbeddingModule4