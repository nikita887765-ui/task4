
import { useState } from 'react'

import Header from './components/Header/Header'
import GameBoard from './components/GameBoard/GameBoard'
import Settings from './components/settings/settings'
import AIChat from './components/AIChat/AIChat'

import { useGame } from './hooks/useGame'
import { defaultMoves } from './data/defaultMoves'

export default function App() {
  const [moves, setMoves] = useState(defaultMoves)
  const [page, setPage] = useState('game')

  const game = useGame(moves)

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <Header page={page} onPageChange={setPage} />

      {page === 'game' && (
        <GameBoard moves={moves} game={game} />
      )}

      {page === 'settings' && (
        <Settings moves={moves} setMoves={setMoves} />
      )}

      {page === 'ai' && (
        <AIChat moves={moves} />
      )}
    </div>
  )
}
