import { useCallback, useState } from 'react'
import { getScores, saveScore } from '../services/leaderboardService'

export function useLeaderboard() {
  const [scores, setScores] = useState(getScores)

  const addScore = useCallback((entry) => {
    setScores(saveScore(entry))
  }, [])

  return { scores, addScore }
}
