import { useState } from 'react'

function WordForm({ onSubmit, error, disabled = false, isValidating = false }) {
  const [word, setWord] = useState('')

  const handleSubmit = async (event) => {
    event.preventDefault()
    const wasAccepted = await onSubmit(word)
    if (wasAccepted) setWord('')
  }

  return (
    <form onSubmit={handleSubmit} className="flex w-full max-w-sm flex-col gap-2">
      <div className="flex gap-2">
        <input
          type="text"
          value={word}
          onChange={(event) => setWord(event.target.value)}
          placeholder="Escribí una palabra"
          autoFocus
          disabled={disabled}
          className="min-w-0 flex-1 rounded-lg border border-neon-cyan/50 bg-night-soft px-3 py-2 text-ink placeholder:text-ink/40 focus:border-neon-cyan focus:shadow-glow-cyan focus:outline-none disabled:opacity-50"
        />
        <button
          type="submit"
          disabled={disabled || isValidating}
          className="rounded-lg border border-neon-pink px-4 py-2 font-display text-sm font-bold text-neon-pink shadow-glow-pink transition-colors hover:bg-neon-pink hover:text-night disabled:cursor-not-allowed disabled:opacity-50"
        >
          {isValidating ? 'Validando...' : 'Enviar'}
        </button>
      </div>
      {error && <p className="text-sm text-danger">{error}</p>}
    </form>
  )
}

export default WordForm
