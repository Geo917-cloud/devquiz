import { CATEGORIES, DIFFICULTIES } from '../data/questions'
import {
  TrophyIcon,
  CategoryIcon,
  DifficultyIcon,
  PlayIcon,
  ArrowRightIcon,
  ChevronRightIcon,
  CheckIcon,
  JsBadgeIcon,
  ReactBadgeIcon,
  CssBadgeIcon,
  HtmlBadgeIcon,
  CsBadgeIcon,
} from './icons'

function CategoryBadge({ type }) {
  switch (type) {
    case 'js':
      return <JsBadgeIcon />
    case 'react':
      return <ReactBadgeIcon />
    case 'css':
      return <CssBadgeIcon />
    case 'html':
      return <HtmlBadgeIcon />
    case 'cs':
      return <CsBadgeIcon />
    default:
      return null
  }
}

export default function StartScreen({
  category,
  setCategory,
  difficulty,
  setDifficulty,
  onStart,
  bestScore,
}) {
  return (
    <div className="home-view">
      <section className="hero-banner">
        <div className="hero-content">
          <h1>
            Welcome to <span>DevQuiz!</span>
          </h1>
          <p>Test your developer knowledge. Choose a category and start the quiz.</p>
          {bestScore !== null && (
            <div className="hero-best">
              <TrophyIcon size={14} />
              <span>Best score: {bestScore}%</span>
            </div>
          )}
        </div>

        <div className="hero-art" aria-hidden="true">
          <div className="mug">
            <span>&lt;/&gt;</span>
          </div>
          <div className="laptop">
            <div className="laptop-screen">
              <span>&lt;/&gt;</span>
            </div>
            <div className="laptop-base" />
          </div>
          <div className="plant">
            <div className="plant-leaves">
              <span />
              <span />
              <span />
            </div>
            <div className="plant-pot" />
          </div>
        </div>
      </section>

      <section className="section-block">
        <h2 className="section-title">
          <span className="title-icon">
            <CategoryIcon size={18} />
          </span>
          Choose Category
        </h2>

        <div className="category-grid">
          {CATEGORIES.map((c) => (
            <button
              key={c.id}
              onClick={() => setCategory(c.id)}
              className={`cat-card ${category === c.id ? 'active' : ''}`}
            >
              <div className={`cat-badge badge-${c.badgeType}`}>
                <CategoryBadge type={c.badgeType} />
              </div>
              <div className="cat-info">
                <div className="cat-name">{c.name}</div>
                <div className="cat-desc">{c.desc}</div>
              </div>
              <span className="cat-arrow">
                <ChevronRightIcon size={15} />
              </span>
            </button>
          ))}
        </div>
      </section>

      <section className="section-block">
        <h2 className="section-title">
          <span className="title-icon">
            <DifficultyIcon size={18} />
          </span>
          Choose Difficulty
        </h2>

        <div className="difficulty-row">
          {DIFFICULTIES.map((d) => (
            <button
              key={d.id}
              onClick={() => setDifficulty(d.id)}
              className={`diff-btn ${difficulty === d.id ? 'active' : ''}`}
            >
              <span className={`diff-dot dot-${d.dot}`} />
              <span className="diff-label">{d.label}</span>
              {difficulty === d.id && (
                <span className="diff-check">
                  <CheckIcon size={12} />
                </span>
              )}
            </button>
          ))}
        </div>
      </section>

      <button onClick={onStart} className="start-btn-main">
        <span className="play-triangle">
          <PlayIcon size={15} />
        </span>
        <span>Start Quiz</span>
        <span className="start-arrow">
          <ArrowRightIcon size={16} />
        </span>
      </button>
    </div>
  )
}