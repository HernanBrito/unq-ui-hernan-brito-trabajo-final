function WordChain({ chain, nextLetter }) {
  if (chain.length === 0) {
    return (
      <p className="text-sm text-slate-500">
        Escribí una palabra para empezar la cadena.
      </p>
    )
  }

  return (
    <section className="flex w-full max-w-sm flex-col items-center gap-3">
      <ol className="flex flex-wrap items-center justify-center gap-2">
        {chain.map((word, index) => (
          <li key={word} className="flex items-center gap-2">
            {index > 0 && <span className="text-slate-400">→</span>}
            <span
              className={`rounded-full px-3 py-1 text-sm font-semibold ${
                index === chain.length - 1
                  ? 'bg-indigo-600 text-white'
                  : 'bg-indigo-100 text-indigo-700'
              }`}
            >
              {word}
            </span>
          </li>
        ))}
      </ol>
      {nextLetter && (
        <p className="text-sm text-slate-600">
          La próxima palabra empieza con:{' '}
          <span className="text-lg font-bold text-indigo-600">{nextLetter}</span>
        </p>
      )}
    </section>
  )
}

export default WordChain
