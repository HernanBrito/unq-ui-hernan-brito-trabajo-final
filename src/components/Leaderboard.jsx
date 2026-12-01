function Leaderboard({ scores }) {
  return (
    <section className="w-full max-w-sm">
      <h2 className="mb-2 font-display text-lg font-bold text-neon-violet">
        Mejores puntajes
      </h2>

      {scores.length === 0 ? (
        <p className="text-sm text-ink/60">Todavía no hay partidas jugadas.</p>
      ) : (
        <ol className="flex flex-col gap-1">
          {scores.map((entry, index) => (
            <li
              key={`${entry.date}-${index}`}
              className="flex items-center justify-between rounded-lg border border-white/10 bg-night-soft px-3 py-2"
            >
              <span className="font-semibold text-neon-cyan">
                {index + 1}. {entry.score} pts
                {entry.isLegend && (
                  <span className="ml-2 text-xs font-bold text-gold" title="Leyenda">
                    ★ Leyenda
                  </span>
                )}
              </span>
              <span className="text-sm text-ink/60">
                {entry.words} palabras ·{' '}
                {new Date(entry.date).toLocaleDateString('es-AR')}
              </span>
            </li>
          ))}
        </ol>
      )}
    </section>
  )
}

export default Leaderboard
