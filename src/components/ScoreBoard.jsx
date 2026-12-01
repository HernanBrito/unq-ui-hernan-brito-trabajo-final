function ScoreBoard({ score }) {
  return (
    <div className="flex flex-col items-center">
      <span className="text-xs uppercase tracking-[0.3em] text-ink/60">Puntaje</span>
      <span className="text-glow font-display text-4xl font-bold text-neon-cyan">
        {score}
      </span>
    </div>
  )
}

export default ScoreBoard