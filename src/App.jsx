import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import WordEmbeddingHome from './components/wordembedding/WordEmbeddingHome'
import WordEmbeddingModule1 from './components/wordembedding/WordEmbeddingModule1'
import WordEmbeddingModule2 from './components/wordembedding/WordEmbeddingModule2'
import WordEmbeddingModule3 from './components/wordembedding/WordEmbeddingModule3'
import WordEmbeddingModule4 from './components/wordembedding/WordEmbeddingModule4'
import WordEmbeddingModule5 from './components/wordembedding/WordEmbeddingModule5'

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<WordEmbeddingHome />} />
        <Route path="/module1" element={<WordEmbeddingModule1 />} />
        <Route path="/module2" element={<WordEmbeddingModule2 />} />
        <Route path="/module3" element={<WordEmbeddingModule3 />} />
        <Route path="/module4" element={<WordEmbeddingModule4 />} />
        <Route path="/module5" element={<WordEmbeddingModule5 />} />
      </Routes>
    </Router>
  )
}

export default App