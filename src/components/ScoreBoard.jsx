function ScoreBoard({ score }) {
  return (
    <p className="text-xl font-semibold text-slate-700">
      Puntaje: <span className="text-indigo-600">{score}</span>
    </p>
  )
}

export default ScoreBoard
