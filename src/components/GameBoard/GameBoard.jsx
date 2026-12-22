
import MoveButton from '../MoveButton/MoveButton'
import ResultPanel from '../ResultPanel/ResultPanel'
import FairnessProof from '../FairnessProof/FairnessProof'

export default function GameBoard({ moves, game }) {
  return (
    <main className="max-w-4xl mx-auto px-5 py-12">

      <div className="text-center mb-12">
        <p className="text-violet-400 font-bold tracking-widest text-sm mb-3">
          WELCOME TO THE ARENA
        </p>

        <h1 className="text-4xl md:text-6xl font-black mb-4">
          ROCK PAPER
          <span className="text-violet-500"> SCISSORS</span>
        </h1>

        <p className="text-slate-400">
          Choose your move and defeat the computer!
        </p>
      </div>

      <div className="bg-slate-800/50 border border-white/10 rounded-3xl p-6 md:p-10">

        <h2 className="text-center font-bold text-xl mb-8">
          Choose your move
        </h2>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
          {moves.map(move => (
            <MoveButton
              key={move.id}
              move={move}
              disabled={game.loading || !!game.result}
              onClick={() => game.play(move)}
            />
          ))}
        </div>

        {game.result && (
          <ResultPanel
            playerMove={game.playerMove}
            computerMove={game.computerMove}
            result={game.result}
            onReset={game.reset}
          />
        )}

        {game.proof && (
          <FairnessProof
            proof={game.proof}
            revealed={!!game.result}
          />
        )}

      </div>

    </main>
  )
}
