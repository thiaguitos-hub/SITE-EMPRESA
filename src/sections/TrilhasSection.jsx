export default function TrilhasSection({ trilhas }) {
  return (
    <section className="grid gap-4">
      {trilhas.map((item) => (
        <div key={item.id} className="rounded-3xl border border-white/10 bg-white/5 p-6">
          <div className="mb-3 flex items-center justify-between gap-4">
            <h3 className="text-lg font-bold text-white">{item.titulo}</h3>
            <span className="text-sm text-cyan-300">{item.progresso}%</span>
          </div>

          <div className="h-3 w-full rounded-full bg-slate-800">
            <div
              className="h-3 rounded-full bg-cyan-400"
              style={{ width: `${item.progresso}%` }}
            />
          </div>
        </div>
      ))}
    </section>
  )
}