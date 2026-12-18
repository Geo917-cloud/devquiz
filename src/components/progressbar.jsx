import { ClockIcon } from './icons'

export default function ProgressBar({ current, total, timeLeft }) {
  const percent = total > 0 ? ((current + 1) / total) * 100 : 0

  return (
    <div className="progress-wrap">
      <div className="progress-meta">
        <span className="progress-q">
          Question <strong>{current + 1}</strong> of {total}
        </span>
        <span className={`progress-timer ${timeLeft <= 10 ? 'warning' : ''}`}>
          <ClockIcon size={14} />
          <span>{timeLeft}s</span>
        </span>
      </div>
      <div className="progress-track">
        <div className="progress-fill" style={{ width: `${percent}%` }} />
      </div>
    </div>
  )
}