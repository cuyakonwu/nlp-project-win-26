import { useState } from 'react'
import { mockMarkets, getArticleForProbability } from './data/mockMarkets'
import './App.css'

function App() {
  const [activeMarketIndex, setActiveMarketIndex] = useState(0)
  const currentMarket = mockMarkets[activeMarketIndex]
  // The slider controls the hypothetical probability (0-100)
  const [sliderProb, setSliderProb] = useState(currentMarket.currentProb)

  const handleMarketChange = (index) => {
    setActiveMarketIndex(index)
    setSliderProb(mockMarkets[index].currentProb)
  }

  // Get the article version based on the slider's probability value
  const activeArticle = getArticleForProbability(currentMarket, sliderProb)

  return (
    <div className="app-container">
      {/* Navbar Section */}
      <nav className="navbar">
        <div className="nav-logo">
          <span className="logo-icon">▲</span>
          <h1>News From The Future</h1>
        </div>
        <div className="nav-links">
          <span>Markets Overview</span>
          <span>About Model</span>
        </div>
      </nav>

      {/* Main Content Layout */}
      <main className="main-content">

        {/* Left Sidebar: Market Selection */}
        <aside className="sidebar">
          <h2>Active Markets</h2>
          <div className="market-list">
            {mockMarkets.map((market, index) => (
              <div
                key={market.id}
                className={`market-card ${index === activeMarketIndex ? 'active' : ''}`}
                onClick={() => handleMarketChange(index)}
              >
                <span className="category-tag">{market.category}</span>
                <h3>{market.question}</h3>
                <div className="market-odds-badge">
                  {market.currentProb}% Current Market
                </div>
              </div>
            ))}
          </div>
        </aside>

        {/* Center/Right: News Article View */}
        <section className="article-view">

          {/* Engineering/Model Control Panel (The Probability Slider) */}
          <div className="control-panel">
            <div className="panel-header">
              <h3>Narrative Context Engine</h3>
              <span className="live-status">● Live Synthesizing</span>
            </div>

            <p className="slider-instructions">
              <strong>Drag the slider</strong> to see how the LLM alters its journalistic tone and framing based on market confidence for the event:
              <br /><em>"{currentMarket.question}"</em>
            </p>

            <div className="slider-container">
              <div className="slider-labels">
                <span>0% (Highly Unlikely)</span>
                <span className="current-val-label">{sliderProb}% Confident</span>
                <span>100% (Near Certainty)</span>
              </div>
              <input
                type="range"
                min="0"
                max="100"
                value={sliderProb}
                className="prob-slider"
                onChange={(e) => setSliderProb(Number(e.target.value))}
              />
            </div>

            <div className="model-insights">
              <strong>Model Tone Target:</strong> <span className="tone-pill">{activeArticle.tone}</span>
            </div>
          </div>

          {/* The Generated News Article */}
          <article className="generated-news">
            <div className="news-meta">
              <span className="timestamp">Simulated Date: Future</span>
              <span className="synthetic-badge">AI Generated Output</span>
            </div>

            <h1 className="article-headline">{activeArticle.headline}</h1>

            <div className="author-line">
              By <strong>{activeArticle.author}</strong> | <em>Synthetic Reporting Unit</em>
            </div>

            {/* Context Card (Ground truth facts the model was given) */}
            <div className="context-card">
              <h4>Model Input Fact Context:</h4>
              <p>{currentMarket.baseContext}</p>
            </div>

            <div className="article-body">
              {activeArticle.body.split('\n').filter(p => p.trim() !== '').map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
          </article>

        </section>
      </main>
    </div>
  )
}

export default App
