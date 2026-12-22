export default function MoveButton({
  move,
  onClick,
  disabled,
}) {
  return (
    <button
      disabled={disabled}
      onClick={onClick}
      className="group bg-slate-800 border border-white/10 rounded-2xl p-6 hover:bg-violet-600 hover:-translate-y-2 hover:border-violet-400 transition-all duration-200 disabled:opacity-40 disabled:cursor-not-allowed"
    >
      <div className="text-5xl mb-4 group-hover:scale-110 transition-transform">
        {move.emoji}
      </div>

      <div className="font-bold text-lg">
        {move.name}
      </div>
    </button>
  )
}