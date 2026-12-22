
import { useEffect, useState } from 'react'
import { getWinner } from '../utils/gameRules'
import { createCommitment } from '../utils/fairness'

export function useGame(moves) {
  const [round, setRound] = useState(null)
  const [roundVersion, setRoundVersion] = useState(0)

  const [playerMove, setPlayerMove] = useState(null)
  const [computerMove, setComputerMove] = useState(null)
  const [result, setResult] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let cancelled = false

    async function prepareRound() {
      setLoading(true)

      if (moves.length < 3) {
        setLoading(false)
        return
      }

      try {
        const randomIndex =
          crypto.getRandomValues(new Uint32Array(1))[0] % moves.length

        const selectedMove = moves[randomIndex]

        const commitment = await createCommitment(selectedMove.id)

        if (!cancelled) {
          setRound(commitment)
          setLoading(false)
        }
      } catch (error) {
        console.error('Round preparation error:', error)

        if (!cancelled) {
          setLoading(false)
        }
      }
    }

    prepareRound()

    return () => {
      cancelled = true
    }
  }, [moves, roundVersion])

  function play(move) {
    if (loading || result || !round) return

    const computer = moves.find(
      item => item.id === round.moveId
    )

    if (!computer) return

    setPlayerMove(move)
    setComputerMove(computer)
    setResult(getWinner(move, computer, moves))
  }

  function reset() {
    setPlayerMove(null)
    setComputerMove(null)
    setResult(null)
    setRound(null)
    setLoading(true)

    setRoundVersion(prev => prev + 1)
  }

  return {
    playerMove,
    computerMove,
    result,
    proof: round,
    loading,
    play,
    reset,
  }
}
