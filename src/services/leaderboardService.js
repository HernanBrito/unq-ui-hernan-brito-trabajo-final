import { LEADERBOARD_STORAGE_KEY, TOP_SCORES } from '../constants/gameConfig.js'

export const getScores = () => {
  try {
    const stored = localStorage.getItem(LEADERBOARD_STORAGE_KEY)
    const scores = stored ? JSON.parse(stored) : []
    return Array.isArray(scores) ? scores : []
  } catch {
    return []
  }
}

// Agrega una jugada, deja las TOP_SCORES mejores y devuelve la lista resultante.
// En empate de puntaje queda primero la jugada más antigua.
export const saveScore = (entry) => {
  const scores = [...getScores(), entry]
    .sort((a, b) => b.score - a.score)
    .slice(0, TOP_SCORES)

  try {
    localStorage.setItem(LEADERBOARD_STORAGE_KEY, JSON.stringify(scores))
  } catch {
    // Si localStorage no está disponible, el ranking dura solo mientras la página siga abierta.
  }

  return scores
}
