import { TrophyIcon, ThumbsUpIcon } from './icons'

export default function ResultScreen({ results, score, total, onRetry, onNewCategory }) {
  const percent = total > 0 ? Math.round((score / total) * 100) : 0

  let level = 'practice'
  let label = 'Keep Practicing'
  let BadgeIcon = ThumbsUpIcon

  if (percent >= 80) {
    level = 'excellent'
    label = 'Excellent!'
    BadgeIcon = TrophyIcon
  } else if (percent >= 60) {
    level = 'good'
    label = 'Good Job'
    BadgeIcon = ThumbsUpIcon
  }

  return (
    <div className="result-view">
      <div className={`result-summary ${level}`}>
        <p className="result-label">Quiz Complete</p>
        <p className="result-percent">{percent}%</p>
        <p className="result-score">
          You scored <strong>{score}</strong> out of {total}
        </p>
        <p className="result-badge-text result-badge-row">
          <BadgeIcon size={18} />
          <span>{label}</span>
        </p>
      </div>

      <h3 className="review-heading">Review Answers</h3>
      <div className="review-list">
        {results.map((r, i) => (
          <div key={i} className={`review-item ${r.isCorrect ? 'correct' : 'wrong'}`}>
            <p className="review-q">
              {i + 1}. {r.question}
            </p>
            <p className="review-ans">
              Your answer: {r.selected === null ? 'No answer (timed out)' : r.options[r.selected]}
            </p>
            {!r.isCorrect && (
              <p className="review-correct">Correct: {r.options[r.answer]}</p>
            )}
            <p className="review-exp">{r.explanation}</p>
          </div>
        ))}
      </div>

      <div className="result-actions">
        <button onClick={onRetry} className="btn-primary">
          Retry Same Settings
        </button>
        <button onClick={onNewCategory} className="btn-secondary">
          Choose New Category
        </button>
      </div>
    </div>
  )
}