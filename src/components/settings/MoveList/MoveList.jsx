import { GripVertical, Trash2 } from 'lucide-react'

export default function MoveList({
  moves,
  setMoves,
}) {
  function handleDragStart(event, index) {
    event.dataTransfer.setData(
      'text/plain',
      String(index)
    )

    event.dataTransfer.effectAllowed = 'move'
  }

  function handleDrop(event, targetIndex) {
    event.preventDefault()

    const sourceIndex = Number(
      event.dataTransfer.getData('text/plain')
    )

    if (
      !Number.isInteger(sourceIndex) ||
      sourceIndex < 0 ||
      sourceIndex >= moves.length ||
      sourceIndex === targetIndex
    ) return

    const updated = [...moves]

    const [moved] = updated.splice(sourceIndex, 1)

    updated.splice(targetIndex, 0, moved)

    setMoves(updated)
  }

  function deleteMove(id) {
    if (moves.length <= 3) return

    if (moves.length - 1 < 3) return

    setMoves(
      moves.filter(move => move.id !== id)
    )
  }

  return (
    <div className="space-y-3">

      {moves.map((move, index) => (
        <div
          key={move.id}
          draggable
          onDragStart={event => handleDragStart(event, index)}
          onDragOver={event => event.preventDefault()}
          onDrop={event => handleDrop(event, index)}
          className="flex items-center gap-3 bg-slate-800 border border-white/10 p-4 rounded-xl cursor-grab active:cursor-grabbing"
        >

          <GripVertical className="text-slate-500" />

          <span className="text-xl">
            {move.emoji}
          </span>

          <span className="font-bold flex-1">
            {move.name}
          </span>

          <span className="text-xs text-slate-500">
            #{index + 1}
          </span>

          <button
            onClick={() => deleteMove(move.id)}
            disabled={moves.length <= 3}
            className="text-red-400 hover:text-red-300 disabled:opacity-30"
            title="Delete move"
          >
            <Trash2 size={18} />
          </button>

        </div>
      ))}

    </div>
  )
}