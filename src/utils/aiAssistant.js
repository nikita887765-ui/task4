import {
  getBeatenMoves,
  getMovesThatBeat,
} from './gameRules'

export function askAssistant(question, moves) {
  const text = question.toLowerCase().trim()

  const normalized = value =>
    value.toLowerCase().replace(/[?!.,]/g, '').trim()

  const move = moves.find(item => {
    return text.includes(normalized(item.name))
  })

  if (!move) {
    return 'I could not find a move with that name. Please mention one of the available moves.'
  }

  const beaten = getBeatenMoves(move, moves)
  const dangerous = getMovesThatBeat(move, moves)

  if (
    text.includes('beat') ||
    text.includes('win against') ||
    text.includes('побежда') ||
    text.includes('победить') ||
    text.includes('выигрывает')
  ) {
    return `${move.name} defeats: ${
      beaten.map(item => `${item.emoji} ${item.name}`).join(', ')
    }.`
  }

  if (
    text.includes('lose') ||
    text.includes('against') ||
    text.includes('проигрыва') ||
    text.includes('проиграть') ||
    text.includes('кто победит')
  ) {
    return `${move.name} loses against: ${
      dangerous.map(item => `${item.emoji} ${item.name}`).join(', ')
    }.`
  }

  if (
    text.includes('strategy') ||
    text.includes('стратег') ||
    text.includes('best')
  ) {
    return `There is no guaranteed winning strategy in a fair random game. Every move defeats ${beaten.length} moves and loses against ${dangerous.length} moves.`
  }

  return `You selected ${move.name}. It defeats ${beaten.map(item => item.name).join(', ')} and loses against ${dangerous.map(item => item.name).join(', ')}.`
}