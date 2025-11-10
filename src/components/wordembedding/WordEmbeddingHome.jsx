import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import './WordEmbeddingGlobalStyles.css'
import WordEmbeddingModuleNavigation from './WordEmbeddingModuleNavigation'
import WordEmbeddingIntroductionPanel from './WordEmbeddingIntroductionPanel'
import './WordEmbeddingHome.css'

export default function WordEmbeddingHome() {
  const navigate = useNavigate()

  const handleModuleChange = (moduleId) => {
    if (moduleId > 0) {
      navigate(`/module${moduleId}`)
    }
  }

  return (
    <div className="wordembedding-homepage-container">
      <div className="wordembedding-homepage-left">
        <WordEmbeddingModuleNavigation
          currentModule={0}
          onModuleChange={handleModuleChange}
        />
      </div>
      <div className="wordembedding-homepage-right">
        <WordEmbeddingIntroductionPanel />
      </div>
    </div>
  )
}