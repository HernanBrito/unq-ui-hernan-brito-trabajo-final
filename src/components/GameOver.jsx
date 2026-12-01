function GameOver({ words, score, onPlayAgain }) {
  return (
    <section className="flex w-full max-w-sm flex-col items-center gap-3 rounded-xl border border-red-300 bg-white p-6 text-center shadow">
      <h2 className="text-2xl font-bold text-red-600">¡Fin de la partida!</h2>
      <p className="text-slate-700">
        Palabras encadenadas: <strong>{words}</strong>
      </p>
      <p className="text-slate-700">
        Puntaje final: <strong>{score}</strong>
      </p>
      <button
        type="button"
        onClick={onPlayAgain}
        className="rounded-lg bg-indigo-600 px-4 py-2 font-semibold text-white hover:bg-indigo-700"
      >
        Jugar otra vez
      </button>
    </section>
  )
}

export default GameOver
