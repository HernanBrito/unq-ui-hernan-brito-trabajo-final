function GameOver({ words, score, onPlayAgain }) {
  return (
    <section className="flex w-full max-w-sm flex-col items-center gap-3 rounded-xl border border-neon-pink bg-night-soft/80 p-6 text-center shadow-glow-pink">
      <h2 className="text-glow font-display text-2xl font-black text-neon-pink">
        ¡FIN DE LA PARTIDA!
      </h2>
      <p>
        Palabras encadenadas: <strong className="text-neon-cyan">{words}</strong>
      </p>
      <p>
        Puntaje final: <strong className="text-neon-cyan">{score}</strong>
      </p>
      <button
        type="button"
        onClick={onPlayAgain}
        className="rounded-lg border border-neon-cyan px-4 py-2 font-display text-sm font-bold text-neon-cyan shadow-glow-cyan transition-colors hover:bg-neon-cyan hover:text-night"
      >
        Jugar otra vez
      </button>
    </section>
  )
}

export default GameOver
