import { ALPHABET, EASTER_EGG_MIN_LETTERS, GOLD_LETTER } from '../constants/alphabet.js'
import { WORD_ERRORS } from '../constants/messages.js'

const ONLY_LETTERS = /^[a-záéíóúüñ]+$/
// Marcas combinables (tildes, diéresis) salvo U+0303, que forma la "ñ".
const DIACRITICS_EXCEPT_ENIE = /[\u0300-\u0302\u0304-\u036f]/g

export const normalizeWord = (word) => word.trim().toLowerCase().normalize('NFC')

export const removeAccents = (text) =>
  text.normalize('NFD').replace(DIACRITICS_EXCEPT_ENIE, '').normalize('NFC')

export const getFirstLetter = (word) => word.charAt(0)

export const getLastLetter = (word) => word.charAt(word.length - 1)

export const isOnlyLetters = (word) => ONLY_LETTERS.test(word)

export const isWordUsed = (word, chain) => chain.includes(word)

export const respectsChain = (word, chain) => {
  if (chain.length === 0) return true
  const previousWord = chain[chain.length - 1]
  return (
    removeAccents(getFirstLetter(word)) === removeAccents(getLastLetter(previousWord))
  )
}

export const calculateScore = (word) => word.length

export const getTotalScore = (chain) =>
  chain.reduce((total, word) => total + calculateScore(word), 0)

// Validaciones locales (sin API). Devuelve el código de error o null si pasa todas.
export const getLocalWordError = (word, chain) => {
  if (word === '') return WORD_ERRORS.EMPTY
  if (!isOnlyLetters(word)) return WORD_ERRORS.INVALID_FORMAT
  if (isWordUsed(word, chain)) return WORD_ERRORS.ALREADY_USED
  if (!respectsChain(word, chain)) return WORD_ERRORS.BROKEN_CHAIN
  return null
}

// Iniciales (en mayúscula y sin tilde) de las palabras de la cadena.
export const getUsedInitials = (chain) =>
  new Set(chain.map((word) => removeAccents(getFirstLetter(word)).toUpperCase()))

// Letras del abecedario ya usadas como inicial (la Ñ no cuenta: viene de regalo).
export const countCompletedLetters = (usedInitials) =>
  ALPHABET.filter((letter) => letter !== GOLD_LETTER && usedInitials.has(letter)).length

export const isEasterEggUnlocked = (usedInitials) =>
  countCompletedLetters(usedInitials) >= EASTER_EGG_MIN_LETTERS