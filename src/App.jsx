import { useState } from 'react'
import Home from './components/Home.jsx'
import Quiz from './components/Quiz.jsx'
import Results from './components/Results.jsx'
import { SUBTESTS } from './data/questions.js'

export default function App() {
  const [view, setView] = useState('home')
  const [config, setConfig] = useState(null)
  const [result, setResult] = useState(null)

  const startQuiz = ({ subtestId, timed, numQuestions }) => {
    setConfig({ subtestId, timed, numQuestions })
    setView('quiz')
  }

  const finishQuiz = (summary) => {
    setResult(summary)
    saveHistory(summary)
    setView('results')
  }

  const goHome = () => {
    setConfig(null)
    setResult(null)
    setView('home')
  }

  return (
    <div className="app">
      <header className="header">
        <h1>CAT4 Level C Practice</h1>
        <p className="subtitle">Cognitive Abilities Test prep for ages 8–9</p>
      </header>
      <main className="main">
        {view === 'home' && <Home onStart={startQuiz} />}
        {view === 'quiz' && (
          <Quiz
            subtest={SUBTESTS[config.subtestId]}
            timed={config.timed}
            numQuestions={config.numQuestions}
            onFinish={finishQuiz}
            onQuit={goHome}
          />
        )}
        {view === 'results' && <Results result={result} onHome={goHome} />}
      </main>
    </div>
  )
}

function saveHistory(summary) {
  try {
    const key = 'cat4-history'
    const prev = JSON.parse(localStorage.getItem(key) || '[]')
    prev.push({
      subtestId: summary.subtestId,
      subtestName: summary.subtestName,
      score: summary.score,
      total: summary.total,
      timeSpentSec: summary.timeSpentSec,
      date: new Date().toISOString()
    })
    localStorage.setItem(key, JSON.stringify(prev.slice(-100)))
  } catch {}
}
