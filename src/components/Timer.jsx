import { WARNING_SECONDS } from '../constants/gameConfig'

function Timer({ secondsLeft }) {
  const isWarning = secondsLeft <= WARNING_SECONDS

  return (
    <div className="flex flex-col items-center">
      <span className="text-xs uppercase tracking-[0.3em] text-ink/60">Tiempo</span>
      <span
        className={`text-glow font-display text-4xl font-bold ${
          isWarning ? 'animate-pulse text-danger' : 'text-neon-violet'
        }`}
      >
        {secondsLeft}
      </span>
    </div>
  )
}

export default Timer
