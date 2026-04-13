import { useState, useEffect, useMemo, useRef } from 'react'

const SECONDS_PER_QUESTION = 45

export default function Quiz({ subtest, timed, numQuestions, onFinish, onQuit }) {
  const questions = useMemo(
    () => pickRandom(subtest.questions, numQuestions),
    [subtest, numQuestions]
  )
  const [index, setIndex] = useState(0)
  const [answers, setAnswers] = useState(() => Array(questions.length).fill(null))
  const [selected, setSelected] = useState(null)
  const totalTime = timed ? questions.length * SECONDS_PER_QUESTION : null
  const [remaining, setRemaining] = useState(totalTime)
  const startRef = useRef(Date.now())

  useEffect(() => {
    if (!timed) return
    const id = setInterval(() => {
      setRemaining((r) => {
        if (r <= 1) {
          clearInterval(id)
          finish(answers)
          return 0
        }
        return r - 1
      })
    }, 1000)
    return () => clearInterval(id)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const q = questions[index]
  const isLast = index === questions.length - 1

  const submit = () => {
    if (selected === null) return
    const next = answers.slice()
    next[index] = selected
    setAnswers(next)
    setSelected(null)
    if (isLast) finish(next)
    else setIndex(index + 1)
  }

  const skip = () => {
    const next = answers.slice()
    next[index] = null
    setAnswers(next)
    setSelected(null)
    if (isLast) finish(next)
    else setIndex(index + 1)
  }

  const finish = (finalAnswers) => {
    const timeSpentSec = Math.round((Date.now() - startRef.current) / 1000)
    let score = 0
    const review = questions.map((question, i) => {
      const chosen = finalAnswers[i]
      const correct = chosen === question.answer
      if (correct) score += 1
      return { question, chosen, correct }
    })
    onFinish({
      subtestId: subtest.id,
      subtestName: subtest.name,
      score,
      total: questions.length,
      review,
      timeSpentSec
    })
  }

  return (
    <div className="quiz">
      <div className="quiz-top">
        <button className="link" onClick={onQuit}>
          ← Quit
        </button>
        <div className="progress">
          Question {index + 1} of {questions.length}
        </div>
        {timed && <div className="timer">⏱ {formatTime(remaining)}</div>}
      </div>

      <div className="instructions">{subtest.instructions}</div>

      <div className="question-card">
        <QuestionStem question={q} />
        <div className="options">
          {q.options.map((opt, i) => (
            <button
              key={i}
              className={`option ${selected === i ? 'selected' : ''}`}
              onClick={() => setSelected(i)}
            >
              <span className="option-letter">{String.fromCharCode(65 + i)}</span>
              <span className="option-text">{opt}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="quiz-actions">
        <button className="btn secondary" onClick={skip}>
          Skip
        </button>
        <button className="btn primary" onClick={submit} disabled={selected === null}>
          {isLast ? 'Finish' : 'Next →'}
        </button>
      </div>
    </div>
  )
}

function QuestionStem({ question }) {
  if (Array.isArray(question.stem)) {
    return (
      <div className="stem stem-words">
        {question.stem.map((w, i) => (
          <span key={i} className="stem-word">
            {w}
          </span>
        ))}
      </div>
    )
  }
  return <div className="stem">{question.stem}</div>
}

function pickRandom(items, n) {
  const copy = items.slice()
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[copy[i], copy[j]] = [copy[j], copy[i]]
  }
  return copy.slice(0, Math.min(n, copy.length))
}

function formatTime(sec) {
  if (sec == null) return ''
  const m = Math.floor(sec / 60)
  const s = sec % 60
  return `${m}:${s.toString().padStart(2, '0')}`
}
