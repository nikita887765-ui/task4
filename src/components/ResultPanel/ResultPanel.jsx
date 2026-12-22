import { RotateCcw } from 'lucide-react'

export default function ResultPanel({
  playerMove,
  computerMove,
  result,
  onReset,
}) {
  if (!result) return null

  const results = {
    win: {
      title: 'YOU WIN!',
      color: 'text-emerald-400',
      emoji: '🏆',
    },
    lose: {
      title: 'YOU LOSE!',
      color: 'text-red-400',
      emoji: '💀',
    },
    draw: {
      title: 'DRAW!',
      color: 'text-yellow-400',
      emoji: '🤝',
    },
  }

  const current = results[result]

  return (
    <section className="mt-8 bg-slate-800 border border-white/10 rounded-2xl p-6 text-center">

      <div className="text-5xl mb-3">
        {current.emoji}
      </div>

      <h2 className={`text-3xl font-black ${current.color}`}>
        {current.title}
      </h2>

      <div className="grid grid-cols-2 gap-4 mt-6">

        <div className="bg-slate-900 rounded-xl p-4">
          <p className="text-slate-400 text-sm mb-2">
            YOU
          </p>

          <div className="text-4xl">
            {playerMove.emoji}
          </div>

          <p className="font-bold mt-2">
            {playerMove.name}
          </p>
        </div>

        <div className="bg-slate-900 rounded-xl p-4">
          <p className="text-slate-400 text-sm mb-2">
            COMPUTER
          </p>

          <div className="text-4xl">
            {computerMove.emoji}
          </div>

          <p className="font-bold mt-2">
            {computerMove.name}
          </p>
        </div>

      </div>

      <button
        onClick={onReset}
        className="mt-6 flex items-center gap-2 mx-auto bg-violet-600 hover:bg-violet-500 px-6 py-3 rounded-xl font-bold transition"
      >
        <RotateCcw size={18} />
        Play again
      </button>

    </section>
  )
}