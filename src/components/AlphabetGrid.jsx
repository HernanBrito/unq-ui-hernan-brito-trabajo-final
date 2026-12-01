import { ALPHABET, GOLD_LETTER } from '../constants/alphabet'

const STYLES = {
  gold: 'border-gold bg-gold/15 text-gold shadow-glow-gold',
  done: 'border-neon-cyan bg-neon-cyan/15 text-neon-cyan shadow-glow-cyan',
  pending: 'border-white/10 text-ink/30',
}

function AlphabetGrid({ usedLetters, showEasterEgg }) {
  return (
    <section className="flex w-full max-w-sm flex-col items-center gap-3">
      <ul className="grid w-full grid-cols-9 gap-1.5" aria-label="Iniciales utilizadas">
        {ALPHABET.map((letter) => {
          const state =
            letter === GOLD_LETTER ? 'gold' : usedLetters.has(letter) ? 'done' : 'pending'

          return (
            <li
              key={letter}
              className={`flex aspect-square items-center justify-center rounded-md border font-display text-sm font-bold transition-colors ${STYLES[state]}`}
            >
              {letter}
            </li>
          )
        })}
      </ul>
      {showEasterEgg && (
        <p className="easter-egg text-center font-display text-lg font-black tracking-wider">
          ¡MITAD DEL ABECEDARIO COMPLETADO! ¡VOS SOS LA VERDADERA LEYENDA!
        </p>
      )}
    </section>
  )
}

export default AlphabetGrid