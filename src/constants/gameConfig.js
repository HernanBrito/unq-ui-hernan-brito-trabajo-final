const API_URL = import.meta.env?.VITE_API_URL ?? 'https://word-api-hmlg.vercel.app'
export const VALIDATE_ENDPOINT = `${API_URL}/api/validate`

export const TURN_SECONDS = 15
export const WARNING_SECONDS = 5
export const TOP_SCORES = 10
export const LEADERBOARD_STORAGE_KEY = 'en-cadenas:leaderboard'
export const API_TIMEOUT_MS = 5000