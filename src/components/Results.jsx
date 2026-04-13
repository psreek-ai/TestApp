import { useState } from 'react'

export default function Results({ result, onHome }) {
  const [showReview, setShowReview] = useState(false)
  const pct = Math.round((result.score / result.total) * 100)
  const wrong = result.review.filter((r) => !r.correct)

  let message = 'Keep practising!'
  if (pct === 100) message = 'Perfect score! 🌟'
  else if (pct >= 80) message = 'Great work!'
  else if (pct >= 60) message = 'Good effort!'

  return (
    <div className="results">
      <section className="panel results-summary">
        <h2>{result.subtestName}</h2>
        <div className="big-score">
          {result.score}<span className="of">/{result.total}</span>
        </div>
        <div className="pct">{pct}%</div>
        <div className="message">{message}</div>
        <div className="meta">Time: {formatTime(result.timeSpentSec)}</div>
      </section>

      <div className="results-actions">
        <button className="btn secondary" onClick={() => setShowReview((v) => !v)}>
          {showReview ? 'Hide review' : `Review answers${wrong.length ? ` (${wrong.length} wrong)` : ''}`}
        </button>
        <button className="btn primary" onClick={onHome}>
          Back to home
        </button>
      </div>

      {showReview && (
        <section className="panel review">
          <h3>Answer review</h3>
          <ol>
            {result.review.map((r, i) => (
              <li key={i} className={r.correct ? 'correct' : 'wrong'}>
                <div className="review-stem">
                  {Array.isArray(r.question.stem)
                    ? r.question.stem.join(', ')
                    : r.question.stem}
                </div>
                <div className="review-ans">
                  <span>
                    Your answer:{' '}
                    <b>
                      {r.chosen === null ? '— (skipped)' : r.question.options[r.chosen]}
                    </b>
                  </span>
                  {!r.correct && (
                    <span>
                      Correct: <b>{r.question.options[r.question.answer]}</b>
                    </span>
                  )}
                </div>
              </li>
            ))}
          </ol>
        </section>
      )}
    </div>
  )
}

function formatTime(sec) {
  const m = Math.floor(sec / 60)
  const s = sec % 60
  return `${m}:${s.toString().padStart(2, '0')}`
}
