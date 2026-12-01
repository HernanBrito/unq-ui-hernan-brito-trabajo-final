import { useEffect, useRef, useState } from 'react'
import AlphabetGrid from './components/AlphabetGrid'
import GameOver from './components/GameOver'
import Leaderboard from './components/Leaderboard'
import ScoreBoard from './components/ScoreBoard'
import Timer from './components/Timer'
import WordChain from './components/WordChain'
import WordForm from './components/WordForm'
import { TURN_SECONDS } from './constants/gameConfig'
import { ERROR_MESSAGES, WORD_ERRORS } from './constants/messages'
import { useLeaderboard } from './hooks/useLeaderboard'
import { useTimer } from './hooks/useTimer'
import { wordExists } from './services/wordService'
import {
  getLastLetter,
  getLocalWordError,
  getTotalScore,
  getUsedInitials,
  isEasterEggUnlocked,
  normalizeWord,
  removeAccents,
} from './utils/wordRules'

function App() {
  const [chain, setChain] = useState([])
  const [error, setError] = useState(null)
  const [isValidating, setIsValidating] = useState(false)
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
      if (!isOutdated()) setError(WORD_ERRORS.NETWORK)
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
    setIsValidating(false)
    reset()
  }

  const score = getTotalScore(chain)
  const usedLetters = getUsedInitials(chain)
  const nextLetter =
    chain.length > 0 && !isExpired
      ? removeAccents(getLastLetter(chain[chain.length - 1])).toUpperCase()
      : null

  return (
    <main className="flex min-h-screen flex-col items-center gap-6 p-6">
      <h1 className="text-glow font-display text-3xl font-black tracking-widest text-neon-pink sm:text-4xl">
        EN-CADENAS
      </h1>
      <div className="flex gap-12">
        <ScoreBoard score={score} />
        <Timer secondsLeft={secondsLeft} />
      </div>
      <WordForm
        key={gameId}
        onSubmit={handleSubmit}
        error={error && ERROR_MESSAGES[error]}
        disabled={isExpired}
        isValidating={isValidating}
      />
      <AlphabetGrid usedLetters={usedLetters} showEasterEgg={isEasterEggUnlocked(usedLetters)} />
      <WordChain chain={chain} nextLetter={nextLetter} />
      {isExpired && (
        <GameOver words={chain.length} score={score} onPlayAgain={handlePlayAgain} />
      )}
      <Leaderboard scores={scores} />
    </main>
  )
}

export default App