export const ALPHABET = 'ABCDEFGHIJKLMNÑOPQRSTUVWXYZ'.split('')

// Ninguna palabra termina en "Ñ", así que nunca podría completarse por encadenamiento:
// arranca en dorado y no se exige para completar el abecedario.
export const GOLD_LETTER = 'Ñ'

// Letras (sin contar la Ñ) que hay que completar para desbloquear el easter egg:
// la mitad de las 26 jugables. hay palabras que el diccionario no toma
export const EASTER_EGG_MIN_LETTERS = 13