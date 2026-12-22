import { useState } from 'react'
import { Plus, Save, RotateCcw } from 'lucide-react'
import MoveList from '../settings/MoveList/MoveList'
import { generateRandomName } from '../../utils/randomNames'

const emojis = ['🔥', '⚡', '🐉', '🌪️', '❄️', '☄️', '🛡️', '👑']

export default function Settings({
  moves,
  setMoves,
  onBack,
}) {
  const [draft, setDraft] = useState(
    moves.map(move => ({ ...move }))
  )

  const [error, setError] = useState('')

  function addMove() {
    if (draft.length >= 99) return

    setDraft([
      ...draft,
      {
        id: crypto.randomUUID(),
        name: generateRandomName(draft),
        emoji: emojis[Math.floor(Math.random() * emojis.length)],
      },
    ])

    setError('')
  }

  function updateMove(id, name) {
    setDraft(current =>
      current.map(move =>
        move.id === id
          ? { ...move, name }
          : move
      )
    )
  }

  function save() {
    if (draft.length < 3 || draft.length % 2 === 0) {
      setError('The number of moves must be odd and at least 3.')
      return
    }

    if (draft.some(move => !move.name.trim())) {
      setError('Every move must have a name.')
      return
    }

    const names = draft.map(move => move.name.trim().toLowerCase())

    if (new Set(names).size !== names.length) {
      setError('Move names must be unique.')
      return
    }

    setMoves(
      draft.map(move => ({
        ...move,
        name: move.name.trim(),
      }))
    )

    onBack()
  }

  function reset() {
    setDraft([
      { id: 'rock', name: 'Rock', emoji: '🪨' },
      { id: 'paper', name: 'Paper', emoji: '📄' },
      { id: 'scissors', name: 'Scissors', emoji: '✂️' },
    ])

    setError('')
  }

  return (
    <main className="max-w-3xl mx-auto px-5 py-12">

      <h1 className="text-4xl font-black mb-3">
        Game settings
      </h1>

      <p className="text-slate-400 mb-8">
        Customize the moves and their winning order.
      </p>

      <div className="bg-slate-800/50 border border-white/10 rounded-2xl p-6">

        <div className="flex justify-between items-center mb-6">

          <h2 className="text-xl font-bold">
            Available moves ({draft.length})
          </h2>

          <button
            onClick={addMove}
            disabled={draft.length >= 99}
            className="flex items-center gap-2 bg-violet-600 hover:bg-violet-500 disabled:opacity-40 px-4 py-2 rounded-xl font-bold"
          >
            <Plus size={18} />
            Add move
          </button>

        </div>

        <MoveList
          moves={draft}
          setMoves={setDraft}
        />

        <div className="mt-6">
          {draft.map(move => (
            <div key={move.id} className="mb-3">
              <label className="text-xs text-slate-400">
                Rename {move.emoji}
              </label>

              <input
                value={move.name}
                onChange={event =>
                  updateMove(move.id, event.target.value)
                }
                maxLength={30}
                className="w-full mt-1 bg-slate-900 border border-white/10 rounded-lg px-3 py-2 outline-none focus:border-violet-500"
              />
            </div>
          ))}
        </div>

        <p className="text-sm text-slate-400 mt-5">
          The order of moves determines which moves defeat others.
          Drag and drop to change the rules.
        </p>

        <p className="text-sm text-slate-400 mt-2">
          You need an odd number of moves (3, 5, 7, 9...).
        </p>

        {error && (
          <p className="text-red-400 mt-4 text-sm">
            {error}
          </p>
        )}

        <div className="flex flex-wrap gap-3 mt-8">

          <button
            onClick={save}
            className="flex items-center gap-2 bg-emerald-600 hover:bg-emerald-500 px-5 py-3 rounded-xl font-bold"
          >
            <Save size={18} />
            Save settings
          </button>

          <button
            onClick={reset}
            className="flex items-center gap-2 bg-slate-700 hover:bg-slate-600 px-5 py-3 rounded-xl font-bold"
          >
            <RotateCcw size={18} />
            Reset
          </button>

          <button
            onClick={onBack}
            className="bg-slate-700 hover:bg-slate-600 px-5 py-3 rounded-xl font-bold"
          >
            Cancel
          </button>

        </div>

      </div>

    </main>
  )
}