
import { useState } from 'react'
import { Bot, Send, User } from 'lucide-react'
import { askAssistant } from '../../utils/aiAssistant'

export default function AIChat({ moves }) {
  const [question, setQuestion] = useState('')
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      text: 'Hello! I can explain the game rules, tell you which moves defeat others and suggest strategies. Ask me anything!'
    }
  ])

  function sendMessage(e) {
    e.preventDefault()

    const value = question.trim()
    if (!value) return

    const answer = askAssistant(value, moves)

    setMessages(prev => [
      ...prev,
      { role: 'user', text: value },
      { role: 'assistant', text: answer }
    ])

    setQuestion('')
  }

  return (
    <main className="max-w-3xl mx-auto px-5 py-10">
      <div className="text-center mb-8">
        <Bot size={42} className="mx-auto text-violet-400 mb-3" />
        <h1 className="text-4xl font-black">AI Assistant</h1>
        <p className="text-slate-400 mt-2">
          Ask questions about game rules and strategy
        </p>
      </div>

      <div className="bg-slate-800/60 border border-white/10 rounded-2xl overflow-hidden">
        <div className="h-96 overflow-y-auto p-5 space-y-4">
          {messages.map((message, index) => (
            <div
              key={index}
              className={`flex gap-3 ${
                message.role === 'user' ? 'justify-end' : 'justify-start'
              }`}
            >
              {message.role === 'assistant' && (
                <Bot className="text-violet-400 shrink-0" />
              )}

              <div className={`max-w-[80%] rounded-2xl p-3 text-sm ${
                message.role === 'user'
                  ? 'bg-violet-600'
                  : 'bg-slate-700 text-slate-200'
              }`}>
                {message.text}
              </div>

              {message.role === 'user' && (
                <User className="text-violet-400 shrink-0" />
              )}
            </div>
          ))}
        </div>

        <form onSubmit={sendMessage} className="flex gap-2 p-4 border-t border-white/10">
          <input
            value={question}
            onChange={e => setQuestion(e.target.value)}
            placeholder="Ask something..."
            className="flex-1 min-w-0 bg-slate-900 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-violet-500"
          />

          <button
            type="submit"
            disabled={!question.trim()}
            className="bg-violet-600 hover:bg-violet-500 disabled:opacity-40 rounded-xl px-4"
          >
            <Send size={20} />
          </button>
        </form>
      </div>
    </main>
  )
}
