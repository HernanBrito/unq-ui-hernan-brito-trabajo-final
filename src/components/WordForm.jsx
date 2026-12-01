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
          className="flex-1 rounded-lg border border-slate-300 bg-white px-3 py-2 text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none disabled:bg-slate-100 disabled:text-slate-500"
        />
        <button
          type="submit"
          disabled={disabled || isValidating}
          className="rounded-lg bg-indigo-600 px-4 py-2 font-semibold text-white hover:bg-indigo-700 disabled:cursor-not-allowed disabled:bg-slate-400"
        >
          {isValidating ? 'Validando...' : 'Enviar'}
        </button>
      </div>
      {error && <p className="text-sm text-red-600">{error}</p>}
    </form>
  )
}

export default WordForm
