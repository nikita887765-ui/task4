
import Settings from '../components/settings/Settings'

export default function SettingsPage({
  moves,
  setMoves,
  onBack,
}) {
  return (
    <Settings
      moves={moves}
      setMoves={setMoves}
      onBack={onBack}
    />
  )
}