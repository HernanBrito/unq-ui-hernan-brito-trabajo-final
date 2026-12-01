function WordChain({ chain, nextLetter }) {
  if (chain.length === 0) {
    return (
      <p className="text-sm text-ink/60">Escribí una palabra para empezar la cadena.</p>
    )
  }

  return (
    <section className="flex w-full max-w-sm flex-col items-center gap-3">
      <ol className="flex flex-wrap items-center justify-center gap-2">
        {chain.map((word, index) => (
          <li key={word} className="flex items-center gap-2">
            {index > 0 && <span className="text-ink/40">→</span>}
            <span
              className={`rounded-full border px-3 py-1 text-sm font-semibold ${
                index === chain.length - 1
                  ? 'border-neon-cyan bg-neon-cyan text-night shadow-glow-cyan'
                  : 'border-neon-cyan/40 text-neon-cyan'
              }`}
            >
              {word}
            </span>
          </li>
        ))}
      </ol>
      {nextLetter && (
        <p className="text-sm text-ink/70">
          La próxima palabra empieza con:{' '}
          <span className="text-glow font-display text-xl font-bold text-neon-pink">
            {nextLetter}
          </span>
        </p>
      )}
    </section>
  )
}

export default WordChain
