import { useEffect, useState } from 'react'

export function useTimer(seconds) {
  const [secondsLeft, setSecondsLeft] = useState(seconds)
  const [hasStarted, setHasStarted] = useState(false)
  const [runId, setRunId] = useState(0)

  const isRunning = hasStarted && secondsLeft > 0
  const isExpired = hasStarted && secondsLeft === 0

  useEffect(() => {
    if (!isRunning) return

    const intervalId = setInterval(() => {
      setSecondsLeft((current) => current - 1)
    }, 1000)

    return () => clearInterval(intervalId)
  }, [isRunning, runId])

  // Arranca el contador o lo vuelve a `seconds` (cambiar runId reinicia el intervalo).
  const restart = () => {
    setSecondsLeft(seconds)
    setHasStarted(true)
    setRunId((id) => id + 1)
  }

  // Deja el contador quieto en `seconds`, listo para una partida nueva.
  const reset = () => {
    setSecondsLeft(seconds)
    setHasStarted(false)
  }

  return { secondsLeft, isRunning, isExpired, restart, reset }
}
