export function getWinner(playerMove, computerMove, moves) {
  if (playerMove.id === computerMove.id) {
    return 'draw'
  }

  const playerIndex = moves.findIndex(
    move => move.id === playerMove.id
  )

  const computerIndex = moves.findIndex(
    move => move.id === computerMove.id
  )

  const difference =
    (playerIndex - computerIndex + moves.length) % moves.length

  return difference <= Math.floor(moves.length / 2)
    ? 'win'
    : 'lose'
}

export function getBeatenMoves(move, moves) {
  return moves.filter(otherMove => {
    if (move.id === otherMove.id) return false

    return getWinner(move, otherMove, moves) === 'win'
  })
}

export function getMovesThatBeat(move, moves) {
  return moves.filter(otherMove => {
    if (move.id === otherMove.id) return false

    return getWinner(otherMove, move, moves) === 'win'
  })
}