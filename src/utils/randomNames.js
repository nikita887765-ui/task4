const names = [
  'Osiris',
  'Fire',
  'Borg',
  'Thunder',
  'Shadow',
  'Phoenix',
  'Dragon',
  'Titan',
  'Storm',
  'Frost',
  'Venom',
  'Nova',
  'Cosmos',
  'Blaze',
  'Vortex',
]

export function generateRandomName(existingMoves = []) {
  const usedNames = existingMoves.map(move =>
    move.name.toLowerCase()
  )

  const availableNames = names.filter(
    name => !usedNames.includes(name.toLowerCase())
  )

  if (availableNames.length > 0) {
    return availableNames[
      Math.floor(Math.random() * availableNames.length)
    ]
  }

  let name

  do {
    name = `Move-${crypto.randomUUID().slice(0, 6)}`
  } while (usedNames.includes(name.toLowerCase()))

  return name
}