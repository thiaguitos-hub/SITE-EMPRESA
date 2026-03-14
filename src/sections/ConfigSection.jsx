export default function ConfigSection({ empresa, slogan }) {
  return (
    <section className="grid gap-4">
      <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
        <h3 className="text-xl font-bold text-white">Empresa</h3>
        <p className="mt-3 text-slate-300">Nome atual: {empresa}</p>
      </div>

      <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
        <h3 className="text-xl font-bold text-white">Slogan</h3>
        <p className="mt-3 text-slate-300">{slogan}</p>
      </div>

      <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
        <h3 className="text-xl font-bold text-white">Observação</h3>
        <p className="mt-3 text-slate-300">
          Nesta primeira versão, as configurações ainda são visuais. Depois podemos
          transformar esta área em edição real de dados.
        </p>
      </div>
    </section>
  )
}