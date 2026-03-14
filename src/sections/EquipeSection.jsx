export default function EquipeSection({ equipe }) {
  return (
    <section className="grid gap-4 lg:grid-cols-3">
      {equipe.map((item) => (
        <div key={item.papel} className="rounded-3xl border border-white/10 bg-white/5 p-6">
          <span className="inline-block rounded-full bg-cyan-400/10 px-3 py-1 text-sm text-cyan-200">
            {item.papel}
          </span>
          <h3 className="mt-4 text-2xl font-bold text-white">{item.nome}</h3>
          <p className="mt-3 leading-relaxed text-slate-300">{item.descricao}</p>
        </div>
      ))}
    </section>
  )
}