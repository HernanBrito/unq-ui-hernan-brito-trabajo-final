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
  const [debugInfo, setDebugInfo] = useState('')
  const [gameId, setGameId] = useState(0)
  const { secondsLeft, isExpired, restart, reset } = useTimer(TURN_SECONDS)
  const { scores, addScore } = useLeaderboard()

  // La respuesta de la API puede llegar cuando el tiempo ya se agotó:
  // este ref permite consultar el valor actual dentro del handler asíncrono.
  const isExpiredRef = useRef(false)
  // Identifica la partida en curso: si el jugador reinicia mientras hay una consulta
  // pendiente, su respuesta pertenece a la partida anterior y se descarta.
  const gameIdRef = useRef(0)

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

    const currentGame = gameIdRef.current
    const isOutdated = () => isExpiredRef.current || gameIdRef.current !== currentGame

    setError(null)
    setDebugInfo('')
    setIsValidating(true)

    try {
      const exists = await wordExists(word)

      if (isOutdated()) return false

      if (!exists) {
        setError(WORD_ERRORS.NOT_FOUND)
        return false
      }

      setChain((currentChain) => [...currentChain, word])
      restart()
      return true
    } catch (apiError) {
      console.error('Error al validar la palabra:', apiError)
      if (!isOutdated()) {
        setDebugInfo(`${apiError.name}: ${apiError.message}`)
        setError(WORD_ERRORS.NETWORK)
      }
      return false
    } finally {
      if (gameIdRef.current === currentGame) setIsValidating(false)
    }
  }

  const handlePlayAgain = () => {
    gameIdRef.current += 1
    setGameId(gameIdRef.current)
    setChain([])
    setError(null)
    setDebugInfo('')
    setIsValidating(false)
    reset()
  }

  return (
    <main className="flex min-h-screen flex-col items-center gap-6 bg-slate-50 p-8">
      <h1 className="text-3xl font-bold text-indigo-600">EN-CADENAS</h1>
      <ScoreBoard score={getTotalScore(chain)} />
      <Timer secondsLeft={secondsLeft} />
      <WordForm
        key={gameId}
        onSubmit={handleSubmit}
        error={error && ERROR_MESSAGES[error]}
        disabled={isExpired}
        isValidating={isValidating}
      />
      {debugInfo && (
        <p className="max-w-sm break-words text-xs text-slate-500">
          Detalle técnico: {debugInfo}
        </p>
      )}
      {isExpired && (
        <div className="flex flex-col items-center gap-3">
          <p className="font-semibold text-red-600">¡Se acabó el tiempo!</p>
          <button
            type="button"
            onClick={handlePlayAgain}
            className="rounded-lg bg-indigo-600 px-4 py-2 font-semibold text-white hover:bg-indigo-700"
          >
            Jugar otra vez
          </button>
        </div>
      )}
      <Leaderboard scores={scores} />
    </main>
  )
}

export default App