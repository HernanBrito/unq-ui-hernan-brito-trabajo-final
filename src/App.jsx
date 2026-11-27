import { useState } from 'react'
import ScoreBoard from './components/ScoreBoard'
import WordForm from './components/WordForm'
import { ERROR_MESSAGES } from './constants/messages'
import { getLocalWordError, getTotalScore, normalizeWord } from './utils/wordRules'

function App() {
  const [chain, setChain] = useState([])
  const [error, setError] = useState(null)

  const handleSubmit = (rawWord) => {
    const word = normalizeWord(rawWord)
    const wordError = getLocalWordError(word, chain)

    if (wordError) {
      setError(wordError)
      return false
    }

    setChain([...chain, word])
    setError(null)
    return true
  }

  return (
    <main className="flex min-h-screen flex-col items-center gap-6 bg-slate-50 p-8">
      <h1 className="text-3xl font-bold text-indigo-600">EN-CADENAS</h1>
      <ScoreBoard score={getTotalScore(chain)} />
      <WordForm onSubmit={handleSubmit} error={error && ERROR_MESSAGES[error]} />
    </main>
  )
}

export default App