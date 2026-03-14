export default function Header({ title, subtitle, userName }) {
  return (
    <header className="mb-8 flex flex-col gap-4 rounded-3xl border border-white/10 bg-white/5 p-6 md:flex-row md:items-center md:justify-between">
      <div>
        <h2 className="text-3xl font-bold text-white">{title}</h2>
        <p className="mt-1 text-slate-400">{subtitle}</p>
      </div>

      <div className="rounded-2xl bg-slate-900 px-4 py-3 text-sm text-slate-300">
        Usuário: <span className="font-semibold text-white">{userName}</span>
      </div>
    </header>
  )
}