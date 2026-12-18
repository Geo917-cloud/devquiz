import { CheckCircleIcon, XCircleIcon, ClockIcon, ArrowRightIcon } from './icons'

export default function QuizCard({
  question,
  selectedAnswer,
  isAnswered,
  onSelect,
  onNext,
  isLast,
}) {
  const letters = ['A', 'B', 'C', 'D']
  const isCorrect = selectedAnswer === question.answer
  const isTimeout = selectedAnswer === null

  return (
    <div className="quiz-card">
      <div className="badge-row">
        <span className="badge badge-cat">{question.category}</span>
        <span className="badge badge-diff">{question.difficulty}</span>
      </div>

      <h2 className="question-title">{question.question}</h2>

      {question.code && (
        <pre className="code-block">
          <code>{question.code}</code>
        </pre>
      )}

      <div className="options-list">
        {question.options.map((opt, index) => {
          const correctIndex = index === question.answer
          const selectedIdx = index === selectedAnswer

          let extraClass = ''
          if (isAnswered) {
            if (correctIndex) extraClass = 'correct'
            else if (selectedIdx) extraClass = 'wrong'
            else extraClass = 'muted'
          }

          return (
            <button
              key={index}
              disabled={isAnswered}
              onClick={() => onSelect(index)}
              className={`option-btn ${extraClass}`}
            >
              <span className="option-letter">{letters[index]}</span>
              <span>{opt}</span>
            </button>
          )
        })}
      </div>

      {isAnswered && (
        <div className={`feedback ${isCorrect ? 'correct' : 'wrong'}`}>
          <p className="feedback-title feedback-title-row">
            {isCorrect ? (
              <>
                <CheckCircleIcon size={16} />
                <span>Correct!</span>
              </>
            ) : isTimeout ? (
              <>
                <ClockIcon size={16} />
                <span>Time is up!</span>
              </>
            ) : (
              <>
                <XCircleIcon size={16} />
                <span>Incorrect</span>
              </>
            )}
          </p>
          <p className="feedback-text">{question.explanation}</p>
        </div>
      )}

      {isAnswered && (
        <button onClick={onNext} className="next-btn next-btn-row">
          <span>{isLast ? 'View Results' : 'Next Question'}</span>
          {!isLast && <ArrowRightIcon size={15} />}
        </button>
      )}
    </div>
  )
}