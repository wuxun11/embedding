import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import styled from 'styled-components';
import { useNavigate } from 'react-router-dom';
import './WordEmbeddingIntroductionPanel.css';

const WordEmbeddingIntroductionPanel = () => {
  const navigate = useNavigate();

  // 状态管理
  const [activeTab, setActiveTab] = useState('concept');
  const [selectedEncoding, setSelectedEncoding] = useState(null);
  const [selectedWords, setSelectedWords] = useState([]);
  const [wordEmbeddings, setWordEmbeddings] = useState({});
  const [distances, setDistances] = useState([]); // 添加distances状态变量
  const [qaFolded, setQaFolded] = useState([true, true, true, true]); // 控制问答的展开/折叠状态
  const canvasRef = useRef(null);

  // 问答数据（基于代码内容）
  const qaItems = [
    {
      question: "在代码中，vector_size=10 参数的作用是什么？",
      answer: "vector_size=10 表示每个词的嵌入向量维度为10。这个参数决定了词向量的维度大小，维度太小可能无法捕捉足够的语义信息，维度太大则会增加计算复杂度。在实际应用中，常见的取值范围是50-300维。"
    },
    {
      question: "window=5 参数的含义是什么？",
      answer: "window=5 表示训练时考虑的上下文窗口大小为5。这意味着在训练过程中，模型会考虑每个词前后各5个词作为上下文信息。窗口大小的选择会影响模型捕捉的语义范围。"
    },
    {
      question: "sg=0 参数表示使用哪种Word2Vec模型？",
      answer: "sg=0 表示使用CBOW(Continuous Bag of Words)模型。如果设置sg=1，则表示使用Skip-Gram模型。CBOW模型适合高频词，训练速度快；而Skip-Gram模型在低频词上表现更好。"
    },
    {
      question: "model.wv.most_similar() 函数的作用是什么？",
      answer: "model.wv.most_similar() 函数用于查找与指定词最相似的词。在代码中，它被用来查找与'人工智能'最相似的前2个词及其相似度得分。这是评估词嵌入质量的一种常见方法。"
    }
  ];

  // 代码运行状态
  const [codeResult, setCodeResult] = useState(null);
  const [isRunning, setIsRunning] = useState(false);

  // 模拟代码运行
  const runCode = () => {
    setIsRunning(true);

    // 模拟代码执行延迟
    setTimeout(() => {
      // 生成模拟结果
      const mockVector = Array(10).fill().map(() => (Math.random() * 2 - 1).toFixed(4));
      const mockSimilarWords = [
        ['未来', (0.7 + Math.random() * 0.2).toFixed(2)],
        ['趋势', (0.6 + Math.random() * 0.2).toFixed(2)]
      ];

      setCodeResult({
        vector: mockVector,
        similarWords: mockSimilarWords
      });
      setIsRunning(false);
    }, 1000);
  };

  // 切换问答的展开/折叠状态
  const toggleQAFold = (index) => {
    const newQaFolded = [...qaFolded];
    newQaFolded[index] = !newQaFolded[index];
    setQaFolded(newQaFolded);
  };

  // 编码方式对比数据
  const encodingMethods = [
    {
      id: 'numeric',
      name: '数字编码（Numeric Encoding）',
      description: '用简单数字表示词语',
      advantages: ['简单直观', '实现容易'],
      disadvantages: ['无法表示语义关系', '编码值大小无意义'],
      example: '苹果:1, 香蕉:2, 橙子:3'
    },
    {
      id: 'onehot',
      name: '独热编码（One-Hot Encoding）',
      description: '用稀疏向量表示词语',
      advantages: ['计算简单', '词语间无干扰'],
      disadvantages: ['维度灾难', '无法表示语义关系'],
      example: '苹果: [1, 0, 0], 香蕉: [0, 1, 0], 橙子: [0, 0, 1]'
    },

    {
      id: 'tfidf',
      name: 'TF-IDF编码（Term Frequency-Inverse Document Frequency）',
      description: '用词频-逆文档频率表示词语重要性',
      advantages: ['考虑词语重要性', '在文本检索中表现良好'],
      disadvantages: ['无法捕捉语义关系', '对文档长度敏感'],
      example: '在文档集中：苹果: [0.2, 0.0, 0.3], 香蕉: [0.1, 0.5, 0.0], 橙子: [0.0, 0.3, 0.2]'
    },
    {
      id: 'embedding',
      name: '词嵌入（Word Embedding）',
      description: '用密集向量表示词语',
      advantages: ['捕捉语义关系', '低维表示'],
      disadvantages: ['需要训练', '可解释性较低'],
      example: '苹果: [0.2, 0.5, -0.3], 香蕉: [0.1, 0.6, -0.2], 橙子: [0.3, 0.4, -0.1]'
    },
  ];

  // 词向量可视化的词语分类
  const wordCategories = {
    '四大名著': ['孙悟空', '行者', '曹操', '刘备', '武松', '李逵', '林黛玉', '贾宝玉'],
    '动物': ['小狗', '小猫', '小鸡', '小兔', '老虎', '狮子', '老鹰', '鲸鱼'],
    '水果': ['苹果', '香蕉', '橙子', '草莓', '葡萄', '芒果', '菠萝', '猕猴桃'],
    '情绪': ['开心', '快乐', '兴奋', '自豪', '难过', '生气', '害怕', '平静']
  };

  // Word2Vec模型对比
  const word2vecModels = [
    {
      id: 'cbow',
      name: 'CBOW (连续词袋模型)',
      description: '用上下文预测中心词',
      advantage: '训练速度快，适合高频词',
      illustration1: '我 [ ? ] 编程 ',
      illustration2: '用 "我" 和 "编程" 预测 [喜欢]'
    },
    {
      id: 'skipgram',
      name: 'Skip-Gram (跳字模型)',
      description: '用中心词预测上下文',
      advantage: '对低频词效果更好',
      illustration1: '[ ? ] [喜欢] [ ? ] ',
      illustration2: '用 "喜欢" 预测 [我] 和 [编程]'

    }
  ];

  // 应用场景
  const applicationScenarios = [
    {
      id: 'search',
      name: '语义搜索',
      description: '理解搜索词的语义，返回更相关的结果',
      icon: '🔍'
    },
    {
      id: 'classification',
      name: '文本分类',
      description: '将文本转换为向量后进行分类',
      icon: '📂'
    },
    {
      id: 'recommendation',
      name: '推荐系统',
      description: '基于向量相似度推荐相关内容',
      icon: '🎯'
    },
    {
      id: 'translation',
      name: '机器翻译',
      description: '捕捉不同语言间的语义对应关系',
      icon: '🌐'
    }
  ];

  // 生成词嵌入向量
  const generateWordEmbeddings = () => {
    const embeddings = {};
    Object.keys(wordCategories).forEach(category => {
      const baseVector = generateRandomVector(3);
      wordCategories[category].forEach(word => {
        const offset = generateRandomVector(3).map(x => x * 0.4);
        embeddings[word] = baseVector.map((val, index) => val + offset[index]);
      });
    });
    setWordEmbeddings(embeddings);
  };

  // 生成随机向量
  const generateRandomVector = (dimension) => {
    const vector = [];
    for (let i = 0; i < dimension; i++) {
      vector.push(Math.random() * 2 - 1); // 范围在[-1, 1]
    }
    return vector;
  };

  // 切换词语选择
  const toggleWordSelection = (word) => {
    if (selectedWords.includes(word)) {
      setSelectedWords(selectedWords.filter(w => w !== word));
    } else {
      setSelectedWords([...selectedWords, word]);
    }
  };

  // 清空选择
  const clearSelection = () => {
    setSelectedWords([]);
  };

  // 可视化选中的词语
  const visualizeSelectedWords = () => {
    if (selectedWords.length === 0 || !canvasRef.current) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    const width = canvas.width;
    const height = canvas.height;

    // 清空画布 - 使用不透明黑色完全清除之前的绘制内容
    ctx.fillStyle = 'rgba(0, 0, 0, 1)';
    ctx.fillRect(0, 0, width, height);

    // 绘制坐标轴
    ctx.strokeStyle = 'rgba(0, 212, 255, 0.5)';
    ctx.lineWidth = 2;

    // X轴
    ctx.beginPath();
    ctx.moveTo(50, height / 2);
    ctx.lineTo(width - 50, height / 2);
    ctx.stroke();

    // Y轴
    ctx.beginPath();
    ctx.moveTo(width / 2, 50);
    ctx.lineTo(width / 2, height - 50);
    ctx.stroke();

    // 添加标签
    ctx.fillStyle = '#00d4ff';
    ctx.font = '12px Arial';
    ctx.fillText('X', width - 30, height / 2 - 10);
    ctx.fillText('Y', width / 2 + 10, 30);

    // 绘制选中的词语
    selectedWords.forEach((word, index) => {
      const vector = wordEmbeddings[word];
      if (vector) {
        const x = (vector[0] + 1) * (width - 100) / 2 + 50;
        const y = (1 - vector[1]) * (height - 100) / 2 + 50;

        // 绘制点
        ctx.fillStyle = `hsl(${index * 60}, 70%, 60%)`;
        ctx.beginPath();
        ctx.arc(x, y, 10, 0, 2 * Math.PI);
        ctx.fill();

        // 绘制标签
        ctx.fillStyle = '#e0e0e0';
        ctx.font = '12px Arial';
        ctx.fillText(word, x + 12, y - 5);
      }
    });
  };

  // 计算词语间的距离
  const calculateDistances = () => {
    if (selectedWords.length < 2) return;

    const distances = [];
    for (let i = 0; i < selectedWords.length; i++) {
      for (let j = i + 1; j < selectedWords.length; j++) {
        const word1 = selectedWords[i];
        const word2 = selectedWords[j];
        if (wordEmbeddings[word1] && wordEmbeddings[word2]) {
          const distance = euclideanDistance(wordEmbeddings[word1], wordEmbeddings[word2]);
          const similarity = 1 / (1 + distance);
          distances.push({
            word1,
            word2,
            distance,
            similarity
          });
        }
      }
    }

    // 按距离排序
    distances.sort((a, b) => a.distance - b.distance);
    return distances;
  };

  // 计算欧几里得距离
  const euclideanDistance = (vec1, vec2) => {
    let sum = 0;
    for (let i = 0; i < vec1.length; i++) {
      sum += Math.pow(vec1[i] - vec2[i], 2);
    }
    return Math.sqrt(sum);
  };

  // 初始化
  useEffect(() => {
    generateWordEmbeddings();
  }, []);

  // 重新生成词向量
  const regenerateEmbeddings = () => {
    generateWordEmbeddings();
    if (selectedWords.length > 0) {
      visualizeSelectedWords();
    }
  };

  // 渲染标签页内容
  const renderTabContent = () => {
    switch (activeTab) {
      case 'concept':
        return renderConceptTab();
      case 'encoding':
        return renderEncodingTab();
      case 'visualization':
        return renderVisualizationTab();
      case 'word2vec':
        return renderWord2VecTab();
      case 'applications':
        return renderApplicationsTab();
      default:
        return renderConceptTab();
    }
  };

  // 概念介绍标签页
  const renderConceptTab = () => {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="concept-content"
      >
        <div className="concept-section">
          <h3>什么是词嵌入？</h3>
          <p>词嵌入是一种将词语转换为数值向量的技术，让计算机能够理解和处理自然语言。</p>
          <div className="key-idea">
            <h4>核心思想</h4>
            <p className="highlighted-key-idea" style={{ color: '#ef4444' }}>词嵌入通过神经网络学习，将词语映射到低维空间中，使得语义相似的词在向量空间中距离更近。</p>
          </div>
        </div>

        <div className="formula-section">
          <h3>词嵌入的数学表达</h3>
          <div className="formula-box">
            <div className="formula">词语 → 数字向量</div>
            <div className="formula-example">
              苹果 → [0.2, 0.5, -0.3]<br />
              香蕉 → [0.1, 0.6, -0.2]<br />
              橙子 → [0.3, 0.4, -0.1]
            </div>
            <div className="formula-desc">
              词嵌入就像给每个词语分配一组数字，这些数字能够表达词语的含义。<br></br>
              就像我们用坐标表示地图上的位置一样，词嵌入用数字向量表示词语在语义空间中的位置。
            </div>
          </div>
        </div>

        <div className="advantages-section">
          <h3>词嵌入的优势</h3>
          <ul className="advantage-list">
            <li className="advantage-item">
              <span className="advantage-icon">✅</span>
              <span className="advantage-text">语义相似的词在向量空间中距离更近</span>
            </li>
            <li className="advantage-item">
              <span className="advantage-icon">✅</span>
              <span className="advantage-text">通过向量运算可以捕捉类比关系（如：国王 - 男人 + 女人 = 女王）</span>
            </li>
            <li className="advantage-item">
              <span className="advantage-icon">✅</span>
              <span className="advantage-text">低维密集表示，计算效率更高</span>
            </li>
            <li className="advantage-item">
              <span className="advantage-icon">✅</span>
              <span className="advantage-text">能更好地泛化到未见过的词汇组合</span>
            </li>
          </ul>
        </div>
      </motion.div>
    );
  };

  // 编码方式对比标签页
  const renderEncodingTab = () => {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="encoding-content"
      >
        <h3>编码方式对比</h3>
        <div className="encoding-grid">
          {encodingMethods.map(method => (
            <motion.div
              key={method.id}
              className={`encoding-card ${selectedEncoding === method.id ? 'selected' : ''}`}
              onClick={() => setSelectedEncoding(method.id)}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <h4>{method.name}</h4>
              <p className="encoding-description">{method.description}</p>
              <div className="encoding-example">{method.example}</div>

              <div className="pros-cons">
                <div className="pros">
                  <h5>优点:</h5>
                  <ul>
                    {method.advantages.map((adv, idx) => (
                      <li key={idx}>✓ {adv}</li>
                    ))}
                  </ul>
                </div>
                <div className="cons">
                  <h5>缺点:</h5>
                  <ul>
                    {method.disadvantages.map((disadv, idx) => (
                      <li key={idx}>✗ {disadv}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    );
  };

  // 词向量可视化标签页
  const renderVisualizationTab = () => {

    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="visualization-content"
      >
        <h3>词向量可视化</h3>

        {/* 词语选择区 */}
        <div className="word-selection-area">
          {Object.entries(wordCategories).map(([category, words]) => (
            <div key={category} className="category-section">
              <h4>{category}</h4>
              <div className="word-buttons">
                {words.map(word => (
                  <button
                    key={word}
                    className={`word-btn ${selectedWords.includes(word) ? 'selected' : ''}`}
                    onClick={() => toggleWordSelection(word)}
                  >
                    {word}
                  </button>
                ))}
              </div>
            </div>
          ))}

          {selectedWords.length > 0 && (
            <div className="selected-words">
              <h4>已选择的词语:</h4>
              <div className="selected-words-list">
                {selectedWords.map(word => (
                  <span key={word} className="selected-word-tag" onClick={() => toggleWordSelection(word)}>
                    {word}
                  </span>
                ))}
              </div>
              <button className="clear-btn" onClick={clearSelection}>清空选择</button>
            </div>
          )}
        </div>

        {/* 可视化控制区 */}
        <div className="visualization-controls">
          <button className="visualize-btn" onClick={visualizeSelectedWords} disabled={selectedWords.length === 0}>
            可视化
          </button>
          <button className="distance-btn" onClick={() => {
            const calculatedDistances = calculateDistances();
            if (calculatedDistances) {
              setDistances(calculatedDistances);
            }
          }} disabled={selectedWords.length < 2}>
            计算距离
          </button>
          <button className="regenerate-btn" onClick={regenerateEmbeddings}>
            重新生成
          </button>
        </div>

        {/* 可视化画布 */}
        <div className="canvas-container">
          <canvas
            ref={canvasRef}
            width={600}
            height={400}
            className="embedding-canvas"
          />
        </div>

        {/* 距离结果 */}
        {distances && distances.length > 0 && (
          <div className="distance-results">
            <h4>词语间距离:</h4>
            <div className="distance-table">
              <table>
                <thead>
                  <tr>
                    <th>词语1</th>
                    <th>词语2</th>
                    <th>距离</th>
                    <th>相似度</th>
                  </tr>
                </thead>
                <tbody>
                  {distances.map((item, idx) => (
                    <tr key={idx}>
                      <td>{item.word1}</td>
                      <td>{item.word2}</td>
                      <td className="distance-value">{item.distance.toFixed(3)}</td>
                      <td className="distance-value">{item.similarity.toFixed(3)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </motion.div>
    );
  };

  // Word2Vec标签页
  const renderWord2VecTab = () => {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="word2vec-content"
      >
        <h3>Word2Vec算法介绍</h3>
        <p>Word2Vec是谷歌(Google)团队在2013年提出的一种词嵌入算法，是一种基于神经网络的语言模型。</p>
        <div className="key-idea">
          <h4>核心思想</h4>
          <p>利用词在文本中的上下文信息来捕捉词之间的语义关系，能够将文本中的词语映射到低维向量空间中，使得语义相似或相关的词在向量空间中距离较近。</p>
        </div>

        <h3>Word2Vec主要模型</h3>
        <div className="word2vec-models">
          {word2vecModels.map(model => (
            <div key={model.id} className="model-card">
              <h4>{model.name}</h4>
              <p>{model.description}</p>
              <div className="model-illustration1">{model.illustration1}</div>
              <div className="model-illustration2">{model.illustration2}</div>
              <div className="model-advantage">优势: {model.advantage}</div>
            </div>
          ))}
        </div>

        <div className="word2vec-code">
          <h4>使用Word2Vec实现词嵌入:</h4>
          <div className="code-actions">
            <button className="run-code-btn" onClick={runCode} disabled={isRunning}>
              {isRunning ? '运行中...' : '运行代码'}
            </button>
          </div>
          <pre>
            <code>
              {`# 使用Word2Vec实现词嵌入 
from gensim.models import Word2Vec 
 
# 准备简单的文本数据（分词后的句子列表） 
sentences = [ 
    ['我', '爱', '学习', '人工智能'], 
    ['人工智能', '是', '未来', '趋势'], 
    ['学习', '使', '我', '快乐'] 
] 
 
# 训练 Word2Vec 模型 
model = Word2Vec(sentences, vector_size=10, window=5, min_count=1, sg=0) 
 
# 获取某个词的词嵌入向量 
word_vector = model.wv['人工智能'] 
print("'人工智能'的词嵌入向量：", word_vector) 
 
# 查找与"人工智能"最相似的词 
similar_words = model.wv.most_similar('人工智能', topn=2) 
print("与'人工智能'最相似的词：", similar_words)`}
            </code>
          </pre>

          {/* 代码运行结果 */}
          {codeResult && (
            <div className="code-result">
              <h4>运行结果：</h4>
              <div className="result-output">
                <p><strong>'人工智能'的词嵌入向量：</strong>[{codeResult.vector.join(', ')}]</p>
                <p><strong>与'人工智能'最相似的词：</strong></p>
                <ul>
                  {codeResult.similarWords.map((item, index) => (
                    <li key={index}>{item[0]} (相似度: {item[1]})</li>
                  ))}
                </ul>
              </div>
            </div>
          )}
        </div>

        {/* 交互式问答部分 */}
        <div className="word2vec-qa">
          <h4>问题思考</h4>
          <div className="qa-container">
            {qaItems.map((item, index) => (
              <div key={index} className="qa-item">
                <div className="question" onClick={() => toggleQAFold(index)}>
                  <span className="question-icon">{qaFolded[index] ? '▶' : '▼'}</span>
                  <span className="question-text">{item.question}</span>
                </div>
                {!qaFolded[index] && (
                  <div className="answer">
                    {item.answer}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </motion.div>
    );
  };

  // 应用场景标签页
  const renderApplicationsTab = () => {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="applications-content"
      >
        <h3>词嵌入的应用场景</h3>
        <div className="applications-grid">
          {applicationScenarios.map(scenario => (
            <motion.div
              key={scenario.id}
              className="application-card"
              whileHover={{ y: -5 }}
            >
              <div className="application-icon">{scenario.icon}</div>
              <h4>{scenario.name}</h4>
              <p>{scenario.description}</p>
            </motion.div>
          ))}
        </div>

        <div className="applications-value">
          <h3>词嵌入的价值</h3>
          <ul className="value-list">
            <li className="value-item">
              <span className="value-icon">🎯</span>
              <span className="value-text">让计算机真正"理解"文本的语义</span>
            </li>
            <li className="value-item">
              <span className="value-icon">⚡</span>
              <span className="value-text">大幅提升自然语言处理任务的效果</span>
            </li>
            <li className="value-item">
              <span className="value-icon">🔄</span>
              <span className="value-text">为各种语言模型提供基础表示</span>
            </li>
            <li className="value-item">
              <span className="value-icon">🌐</span>
              <span className="value-text">促进跨语言理解和翻译</span>
            </li>
          </ul>
        </div>
      </motion.div>
    );
  };

  return (
    <Container>
      <Header>
        <Title>词嵌入探索实验室</Title>
        <Subtitle>探究计算机是如何读懂文字含义的</Subtitle>
      </Header>

      <TabContainer>
        <Tabs>
          <Tab
            $isActive={activeTab === 'concept'}
            onClick={() => setActiveTab('concept')}
          >
            概念介绍
          </Tab>
          <Tab
            $isActive={activeTab === 'encoding'}
            onClick={() => setActiveTab('encoding')}
          >
            编码方式对比
          </Tab>
          <Tab
            $isActive={activeTab === 'visualization'}
            onClick={() => setActiveTab('visualization')}
          >
            词向量可视化
          </Tab>
          <Tab
            $isActive={activeTab === 'word2vec'}
            onClick={() => setActiveTab('word2vec')}
          >
            Word2Vec算法
          </Tab>
          <Tab
            $isActive={activeTab === 'applications'}
            onClick={() => setActiveTab('applications')}
          >
            应用场景
          </Tab>
        </Tabs>
      </TabContainer>

      <ContentArea>
        {renderTabContent()}
      </ContentArea>

      <NextButton onClick={() => navigate('/module1')}>
        开始探索词嵌入实验 →
      </NextButton>
    </Container>
  );
};

// 样式组件
const Container = styled.div`
  width: 100%;
  max-width: 1400px;
  margin: 0 auto;
  padding: 2rem;
  color: #e0e0e0;
`;

const Header = styled.div`
  text-align: center;
  margin-bottom: 2rem;
`;

const Title = styled.h1`
  font-size: 2.5rem;
  margin: 0;
  color: #3b82f6;
  text-shadow: 0 0 10px rgba(59, 130, 246, 0.3);
`;

const Subtitle = styled.p`
  font-size: 1.2rem;
  margin: 0.5rem 0 0;
  color: #94a3b8;
`;

const TabContainer = styled.div`
  margin-bottom: 2rem;
`;

const Tabs = styled.div`
  display: flex;
  gap: 0.5rem;
  overflow-x: auto;
  padding-bottom: 0.5rem;
  scrollbar-width: thin;
  scrollbar-color: rgba(59, 130, 246, 0.3) transparent;
`;

const Tab = styled.button`
  padding: 0.75rem 1.5rem;
  border: 2px solid transparent;
  background: ${props => props.$isActive ? 'linear-gradient(135deg, #3b82f6, #1d4ed8)' : 'rgba(30, 41, 59, 0.8)'};
  color: ${props => props.$isActive ? '#ffffff' : '#94a3b8'};
  border-radius: 8px;
  cursor: pointer;
  font-size: 1rem;
  font-weight: 500;
  transition: all 0.3s ease;
  white-space: nowrap;
  border-color: ${props => props.$isActive ? '#3b82f6' : 'rgba(59, 130, 246, 0.2)'};

  &:hover {
    background: ${props => props.$isActive ? 'linear-gradient(135deg, #2563eb, #1e40af)' : 'rgba(59, 130, 246, 0.1)'};
    color: ${props => props.$isActive ? '#ffffff' : '#cbd5e1'};
    transform: translateY(-2px);
  }
`;

const ContentArea = styled.div`
  background: rgba(30, 41, 59, 0.8);
  border-radius: 16px;
  border: 1px solid rgba(59, 130, 246, 0.2);
  padding: 2rem;
  min-height: 600px;
`;

const NextButton = styled.button`
  display: block;
  margin: 2rem auto 0;
  padding: 1rem 2rem;
  background: linear-gradient(135deg, #3b82f6, #1d4ed8);
  color: white;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  font-size: 1.1rem;
  font-weight: 600;
  transition: all 0.3s ease;

  &:hover {
    background: linear-gradient(135deg, #2563eb, #1e40af);
    transform: translateY(-2px);
    box-shadow: 0 4px 15px rgba(59, 130, 246, 0.4);
  }
`;

export default WordEmbeddingIntroductionPanel;