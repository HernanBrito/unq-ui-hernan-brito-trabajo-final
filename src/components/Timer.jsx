import { WARNING_SECONDS } from '../constants/gameConfig'

function Timer({ secondsLeft }) {
  const isWarning = secondsLeft <= WARNING_SECONDS

  return (
    <p className="text-xl font-semibold text-slate-700">
      Tiempo:{' '}
      <span className={isWarning ? 'text-red-600' : 'text-indigo-600'}>
        {secondsLeft}s
      </span>
    </p>
  )
}

export default Timer
