import GameBoard from '../components/GameBoard'

export default function GamePage({ moves, game }) {
  return (
    <GameBoard
      moves={moves}
      game={game}
    />
  )
}