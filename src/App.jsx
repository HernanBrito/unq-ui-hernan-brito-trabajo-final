import { useEffect, useRef, useState } from 'react'
import Leaderboard from './components/Leaderboard'
import ScoreBoard from './components/ScoreBoard'
import Timer from './components/Timer'
import WordForm from './components/WordForm'
import { TURN_SECONDS } from './constants/gameConfig'
import { ERROR_MESSAGES, WORD_ERRORS } from './constants/messages'
import { useLeaderboard } from './hooks/useLeaderboard'
import { useTimer } from './hooks/useTimer'
import { wordExists } from './services/wordService'
import { getLocalWordError, getTotalScore, normalizeWord } from './utils/wordRules'

function App() {
  const [chain, setChain] = useState([])
  const [error, setError] = useState(null)
  const [isValidating, setIsValidating] = useState(false)
  const { secondsLeft, isExpired, restart } = useTimer(TURN_SECONDS)
  const { scores, addScore } = useLeaderboard()

  // La respuesta de la API puede llegar cuando el tiempo ya se agotó:
  // este ref permite consultar el valor actual dentro del handler asíncrono.
  const isExpiredRef = useRef(false)

  useEffect(() => {
    isExpiredRef.current = isExpired
  }, [isExpired])

  useEffect(() => {
    if (isExpired) {
      addScore({ score: getTotalScore(chain), words: chain.length, date: Date.now() })
    }
  }, [isExpired, chain, addScore])

  const handleSubmit = async (rawWord) => {
    if (isExpired || isValidating) return false

    const word = normalizeWord(rawWord)
    const localError = getLocalWordError(word, chain)

    if (localError) {
      setError(localError)
      return false
    }

    setError(null)
    setIsValidating(true)

    try {
      const exists = await wordExists(word)

      if (isExpiredRef.current) return false

      if (!exists) {
        setError(WORD_ERRORS.NOT_FOUND)
        return false
      }

      setChain((currentChain) => [...currentChain, word])
      restart()
      return true
    } catch (apiError) {
      console.error('Error al validar la palabra:', apiError)
      if (!isExpiredRef.current) setError(WORD_ERRORS.NETWORK)
      return false
    } finally {
      setIsValidating(false)
    }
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
        isValidating={isValidating}
      />
      {isExpired && <p className="font-semibold text-red-600">¡Se acabó el tiempo!</p>}
      <Leaderboard scores={scores} />
    </main>
  )
}

export default App
