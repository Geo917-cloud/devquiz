import { useState, useEffect, useRef } from 'react'
import { QUESTIONS } from './data/questions'
import Sidebar from './components/sidebar'
import StartScreen from './components/startscreen'
import QuizCard from './components/quizcard'
import ProgressBar from './components/progressbar'
import ResultScreen from './components/resultscreen'
import { TrophyIcon, MenuIcon } from './components/icons'

const QUESTION_TIME = 30

function shuffle(arr) {
  const copy = [...arr]
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[copy[i], copy[j]] = [copy[j], copy[i]]
  }
  return copy
}

export default function App() {
  const [activeTab, setActiveTab] = useState('home')
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [screen, setScreen] = useState('start')
  const [category, setCategory] = useState('javascript')
  const [difficulty, setDifficulty] = useState('easy')
  const [quizQuestions, setQuizQuestions] = useState([])
  const [currentIndex, setCurrentIndex] = useState(0)
  const [selectedAnswer, setSelectedAnswer] = useState(null)
  const [isAnswered, setIsAnswered] = useState(false)
  const [score, setScore] = useState(0)
  const [results, setResults] = useState([])
  const [timeLeft, setTimeLeft] = useState(QUESTION_TIME)
  const [bestScore, setBestScore] = useState(null)
  const [history, setHistory] = useState([])
  const timerRef = useRef(null)

  useEffect(() => {
    const saved = localStorage.getItem('devquiz_best')
    if (saved !== null) setBestScore(Number(saved))

    const savedHistory = localStorage.getItem('devquiz_history')
    if (savedHistory) {
      try {
        setHistory(JSON.parse(savedHistory))
      } catch {
        setHistory([])
      }
    }
  }, [])

  useEffect(() => {
    if (screen !== 'quiz' || isAnswered || activeTab !== 'home') return

    setTimeLeft(QUESTION_TIME)
    timerRef.current = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timerRef.current)
          handleTimeout()
          return 0
        }
        return prev - 1
      })
    }, 1000)

    return () => clearInterval(timerRef.current)
  }, [screen, currentIndex, isAnswered, activeTab])

  const handleTimeout = () => {
    if (isAnswered) return
    const q = quizQuestions[currentIndex]
    setIsAnswered(true)
    setSelectedAnswer(null)
    setResults((prev) => [
      ...prev,
      {
        question: q.question,
        options: q.options,
        answer: q.answer,
        selected: null,
        isCorrect: false,
        explanation: q.explanation,
      },
    ])
  }

  const startQuiz = () => {
    let filtered = QUESTIONS.filter(
      (q) => q.category === category && q.difficulty === difficulty
    )
    if (filtered.length === 0) {
      filtered = QUESTIONS.filter((q) => q.category === category)
    }
    if (filtered.length === 0) {
      filtered = QUESTIONS
    }

    const selected = shuffle(filtered).slice(0, 10)
    setQuizQuestions(selected)
    setCurrentIndex(0)
    setSelectedAnswer(null)
    setIsAnswered(false)
    setScore(0)
    setResults([])
    setTimeLeft(QUESTION_TIME)
    setScreen('quiz')
    setActiveTab('home')
    setSidebarOpen(false)
  }

  const handleSelect = (index) => {
    if (isAnswered) return
    clearInterval(timerRef.current)
    const q = quizQuestions[currentIndex]
    const correct = index === q.answer

    setSelectedAnswer(index)
    setIsAnswered(true)
    if (correct) setScore((s) => s + 1)

    setResults((prev) => [
      ...prev,
      {
        question: q.question,
        options: q.options,
        answer: q.answer,
        selected: index,
        isCorrect: correct,
        explanation: q.explanation,
      },
    ])
  }

  const handleNext = () => {
    if (currentIndex + 1 >= quizQuestions.length) {
      const total = quizQuestions.length
      const percent = Math.round((score / total) * 100)

      const saved = localStorage.getItem('devquiz_best')
      if (saved === null || percent > Number(saved)) {
        localStorage.setItem('devquiz_best', String(percent))
        setBestScore(percent)
      }

      const attempt = {
        date: new Date().toLocaleString(),
        category,
        difficulty,
        score,
        total,
        percent,
      }
      const updatedHistory = [attempt, ...history].slice(0, 20)
      setHistory(updatedHistory)
      localStorage.setItem('devquiz_history', JSON.stringify(updatedHistory))

      setScreen('result')
    } else {
      setCurrentIndex((i) => i + 1)
      setSelectedAnswer(null)
      setIsAnswered(false)
      setTimeLeft(QUESTION_TIME)
    }
  }

  const resetToStart = () => {
    clearInterval(timerRef.current)
    setScreen('start')
  }

  const handleNavigate = (tab) => {
    if (screen === 'quiz' && tab !== 'home') {
      clearInterval(timerRef.current)
      setScreen('start')
    }
    setActiveTab(tab)
  }

  const handleGoHome = () => {
    clearInterval(timerRef.current)
    setScreen('start')
    setActiveTab('home')
  }

  return (
    <div className="app-layout">
      <Sidebar
        activeTab={activeTab}
        onNavigate={handleNavigate}
        onGoHome={handleGoHome}
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      <div className="main-area">
        <header className="top-bar">
          <button
            className="menu-toggle"
            onClick={() => setSidebarOpen(true)}
            aria-label="Open menu"
          >
            <MenuIcon size={22} />
          </button>

          <div className="top-bar-right">
            <div className="top-status">
              <span className="online-dot" />
              <span className="online-text">Online</span>
            </div>
          </div>
        </header>

        <main className="main-content">
          {activeTab === 'home' && (
            <>
              {screen === 'start' && (
                <StartScreen
                  category={category}
                  setCategory={setCategory}
                  difficulty={difficulty}
                  setDifficulty={setDifficulty}
                  onStart={startQuiz}
                  bestScore={bestScore}
                />
              )}

              {screen === 'quiz' && quizQuestions.length > 0 && (
                <div className="quiz-wrapper">
                  <ProgressBar
                    current={currentIndex}
                    total={quizQuestions.length}
                    timeLeft={timeLeft}
                  />
                  <QuizCard
                    question={quizQuestions[currentIndex]}
                    selectedAnswer={selectedAnswer}
                    isAnswered={isAnswered}
                    onSelect={handleSelect}
                    onNext={handleNext}
                    isLast={currentIndex + 1 === quizQuestions.length}
                  />
                </div>
              )}

              {screen === 'result' && (
                <ResultScreen
                  results={results}
                  score={score}
                  total={quizQuestions.length}
                  onRetry={startQuiz}
                  onNewCategory={resetToStart}
                />
              )}
            </>
          )}

          {activeTab === 'results' && (
            <div className="panel-card">
              <h2>My Results</h2>
              {history.length === 0 ? (
                <p className="muted-text">
                  No quiz attempts yet. Complete a quiz to see your results here.
                </p>
              ) : (
                <div className="history-list">
                  {history.map((item, idx) => (
                    <div key={idx} className="history-row">
                      <div>
                        <strong>{item.category}</strong> ({item.difficulty})
                        <div className="muted-small">{item.date}</div>
                      </div>
                      <div className="history-score">
                        {item.score}/{item.total} ({item.percent}%)
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {activeTab === 'leaderboard' && (
            <div className="panel-card">
              <h2>Leaderboard</h2>
              <p className="muted-text">
                Your personal best is currently{' '}
                {bestScore !== null ? `${bestScore}%` : 'not set yet'}.
              </p>
              <div className="leaderboard-list">
                <div className="leader-row top">
                  <span className="leader-rank">
                    <TrophyIcon size={16} /> #1
                  </span>
                  <span>DevQuiz Champion</span>
                  <strong>{bestScore !== null ? `${bestScore}%` : '—'}</strong>
                </div>
                <div className="leader-row">
                  <span className="leader-rank">#2</span>
                  <span>Code Ninja</span>
                  <strong>82%</strong>
                </div>
                <div className="leader-row">
                  <span className="leader-rank">#3</span>
                  <span>Bug Hunter</span>
                  <strong>75%</strong>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'settings' && (
            <div className="panel-card">
              <h2>Settings</h2>
              <p className="muted-text">Preferences and reset options.</p>
              <button
                className="btn-secondary"
                onClick={() => {
                  localStorage.removeItem('devquiz_best')
                  localStorage.removeItem('devquiz_history')
                  setBestScore(null)
                  setHistory([])
                }}
              >
                Reset Best Score &amp; History
              </button>
            </div>
          )}

          {activeTab === 'about' && (
            <div className="panel-card">
              <h2>About DevQuiz</h2>
              <p className="muted-text">
                DevQuiz is a developer quiz application built with React and Vite.
                Practice JavaScript, React, CSS, HTML, and C#/CS fundamentals with
                timed questions and answer reviews.
              </p>
            </div>
          )}
        </main>
      </div>
    </div>
  )
}