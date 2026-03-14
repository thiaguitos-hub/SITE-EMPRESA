import {
  Bell,
  BookOpen,
  FileText,
  LayoutDashboard,
  Settings,
  Users,
} from 'lucide-react'

const items = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'noticias', label: 'Notícias', icon: Bell },
  { id: 'relatorios', label: 'Relatórios', icon: FileText },
  { id: 'trilhas', label: 'Trilhas', icon: BookOpen },
  { id: 'equipe', label: 'Equipe Scrum', icon: Users },
  { id: 'config', label: 'Configurações', icon: Settings },
]

export default function Sidebar({ activeSection, setActiveSection, empresa, onLogout }) {
  return (
    <aside className="w-full border-b border-white/10 bg-slate-900 p-4 lg:min-h-screen lg:w-72 lg:border-b-0 lg:border-r">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-white">{empresa}</h1>
        <p className="text-sm text-slate-400">Sistema interno corporativo</p>
      </div>

      <nav className="grid gap-2">
        {items.map((item) => {
          const Icon = item.icon
          const active = activeSection === item.id

          return (
            <button
              key={item.id}
              onClick={() => setActiveSection(item.id)}
              className={`flex items-center gap-3 rounded-2xl px-4 py-3 text-left transition ${
                active
                  ? 'bg-cyan-400 text-slate-950 font-bold'
                  : 'bg-white/5 text-white hover:bg-white/10'
              }`}
            >
              <Icon size={18} />
              {item.label}
            </button>
          )
        })}
      </nav>

      <button
        onClick={onLogout}
        className="mt-6 w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white transition hover:bg-white/10"
      >
        Sair
      </button>
    </aside>
  )
}