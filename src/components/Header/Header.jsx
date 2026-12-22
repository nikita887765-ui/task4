
import {
  Gamepad2,
  Settings as SettingsIcon,
  Bot
} from 'lucide-react'

export default function Header({ page, onPageChange }) {
  const navItems = [
    { id: 'game', label: 'Game', icon: Gamepad2 },
    { id: 'settings', label: 'Settings', icon: SettingsIcon },
    { id: 'ai', label: 'AI Assistant', icon: Bot }
  ]

  return (
    <header className="border-b border-white/10 bg-slate-900">
      <div className="max-w-6xl mx-auto px-5 py-4 flex items-center justify-between">
        <div className="text-xl font-black text-violet-400">
          RPS ARENA
        </div>

        <nav className="flex items-center gap-3">
          {navItems.map(item => {
            const Icon = item.icon

            return (
              <button
                key={item.id}
                onClick={() => onPageChange(item.id)}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl transition ${
                  page === item.id
                    ? 'bg-violet-600 text-white'
                    : 'text-slate-400 hover:bg-slate-800'
                }`}
              >
                <Icon size={18} />
                {item.label}
              </button>
            )
          })}
        </nav>
      </div>
    </header>
  )
}
