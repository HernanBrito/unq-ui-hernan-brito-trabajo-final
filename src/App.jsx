import { useState } from 'react'
import ScoreBoard from './components/ScoreBoard'
import Timer from './components/Timer'
import WordForm from './components/WordForm'
import { TURN_SECONDS } from './constants/gameConfig'
import { ERROR_MESSAGES } from './constants/messages'
import { useTimer } from './hooks/useTimer'
import { getLocalWordError, getTotalScore, normalizeWord } from './utils/wordRules'

function App() {
  const [chain, setChain] = useState([])
  const [error, setError] = useState(null)
  const { secondsLeft, isExpired, restart } = useTimer(TURN_SECONDS)

  const handleSubmit = (rawWord) => {
    if (isExpired) return false

    const word = normalizeWord(rawWord)
    const wordError = getLocalWordError(word, chain)

    if (wordError) {
      setError(wordError)
      return false
    }

    setChain([...chain, word])
    setError(null)
    restart()
    return true
  }

  return (
    <main className="flex min-h-screen flex-col items-center gap-6 bg-slate-50 p-8">
      <h1 className="text-3xl font-bold text-indigo-600">EN-CADENAS</h1>
      <ScoreBoard score={getTotalScore(chain)} />
      <Timer secondsLeft={secondsLeft} />
      <WordForm
        onSubmit={handleSubmit}
        error={error && ERROR_MESSAGES[error]}
        disabled={isExpired}
      />
      {isExpired && <p className="font-semibold text-red-600">¡Se acabó el tiempo!</p>}
    </main>
  )
}

export default App
