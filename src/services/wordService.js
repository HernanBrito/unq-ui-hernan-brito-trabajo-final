import { API_TIMEOUT_MS, VALIDATE_ENDPOINT } from '../constants/gameConfig.js'

// Consulta a la API de la cátedra si la palabra existe en el diccionario español.
// Devuelve true/false. Lanza un error si la API no responde, tarda demasiado o devuelve un status distinto de 200.
export const wordExists = async (word) => {
  const response = await fetch(`${VALIDATE_ENDPOINT}?word=${encodeURIComponent(word)}`, {
    signal: AbortSignal.timeout(API_TIMEOUT_MS),
  })

  if (!response.ok) {
    throw new Error(`No se pudo validar la palabra (status ${response.status})`)
  }

  const data = await response.json()
  return data.exists === true
}
