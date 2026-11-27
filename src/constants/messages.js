export const WORD_ERRORS = {
  EMPTY: 'EMPTY',
  INVALID_FORMAT: 'INVALID_FORMAT',
  ALREADY_USED: 'ALREADY_USED',
  BROKEN_CHAIN: 'BROKEN_CHAIN',
  NOT_FOUND: 'NOT_FOUND',
  NETWORK: 'NETWORK',
}

export const ERROR_MESSAGES = {
  [WORD_ERRORS.EMPTY]: 'Escribí una palabra.',
  [WORD_ERRORS.INVALID_FORMAT]: 'Ingresá una sola palabra, solo con letras.',
  [WORD_ERRORS.ALREADY_USED]: 'La palabra ya fue utilizada.',
  [WORD_ERRORS.BROKEN_CHAIN]: 'La palabra no respeta la regla de encadenamiento.',
  [WORD_ERRORS.NOT_FOUND]: 'La palabra no existe.',
  [WORD_ERRORS.NETWORK]: 'No pudimos validar la palabra. Revisá tu conexión e intentá de nuevo.',
}
