import { useState, useEffect } from 'react'
import { SUBTESTS, SUBTEST_ORDER } from '../data/questions.js'

export default function Home({ onStart }) {
  const [timed, setTimed] = useState(true)
  const [numQuestions, setNumQuestions] = useState(10)
  const [history, setHistory] = useState([])

  useEffect(() => {
    try {
      setHistory(JSON.parse(localStorage.getItem('cat4-history') || '[]'))
    } catch {}
  }, [])

  const clearHistory = () => {
    if (confirm('Clear all score history?')) {
      localStorage.removeItem('cat4-history')
      setHistory([])
    }
  }

  const bestFor = (subtestId) => {
    const runs = history.filter((h) => h.subtestId === subtestId)
    if (!runs.length) return null
    const best = runs.reduce((a, b) =>
      a.score / a.total >= b.score / b.total ? a : b
    )
    return `${best.score}/${best.total}`
  }

  return (
    <div className="home">
      <section className="panel">
        <h2>Practice settings</h2>
        <div className="settings">
          <label className="toggle">
            <input
              type="checkbox"
              checked={timed}
              onChange={(e) => setTimed(e.target.checked)}
            />
            <span>Timed mode (45 seconds per question)</span>
          </label>
          <label className="select">
            <span>Questions per test:</span>
            <select
              value={numQuestions}
              onChange={(e) => setNumQuestions(Number(e.target.value))}
            >
              <option value={5}>5 (quick)</option>
              <option value={10}>10 (standard)</option>
              <option value={20}>20 (full bank)</option>
            </select>
          </label>
        </div>
      </section>

      <section className="panel">
        <h2>Choose a subtest</h2>
        <div className="subtest-grid">
          {SUBTEST_ORDER.map((id) => {
            const s = SUBTESTS[id]
            const best = bestFor(id)
            return (
              <button
                key={id}
                className="subtest-card"
                onClick={() => onStart({ subtestId: id, timed, numQuestions })}
              >
                <div className="battery">{s.battery}</div>
                <div className="name">{s.name}</div>
                <div className="desc">{s.description}</div>
                {best && <div className="best">Best: {best}</div>}
              </button>
            )
          })}
        </div>
      </section>

      {history.length > 0 && (
        <section className="panel">
          <div className="panel-head">
            <h2>Recent attempts</h2>
            <button className="link" onClick={clearHistory}>
              Clear history
            </button>
          </div>
          <ul className="history">
            {history
              .slice()
              .reverse()
              .slice(0, 8)
              .map((h, i) => (
                <li key={i}>
                  <span className="h-name">{h.subtestName}</span>
                  <span className="h-score">
                    {h.score}/{h.total}
                  </span>
                  <span className="h-date">
                    {new Date(h.date).toLocaleDateString()}
                  </span>
                </li>
              ))}
          </ul>
        </section>
      )}
    </div>
  )
}
