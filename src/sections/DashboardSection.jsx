import StatCard from '../components/StatCard'

export default function DashboardSection({ metricas }) {
  return (
    <section>
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {metricas.map((item) => (
          <StatCard key={item.titulo} titulo={item.titulo} valor={item.valor} />
        ))}
      </div>

      <div className="mt-8 grid gap-6 xl:grid-cols-2">
        <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
          <h3 className="text-xl font-bold text-white">Resumo do sistema</h3>
          <p className="mt-4 leading-relaxed text-slate-300">
            Este painel mostra os principais indicadores da empresa, ajudando na
            organização interna, no acompanhamento das demandas e na redução da
            terceirização de serviços.
          </p>
        </div>

        <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
          <h3 className="text-xl font-bold text-white">Objetivo principal</h3>
          <p className="mt-4 leading-relaxed text-slate-300">
            Melhorar a comunicação, otimizar o tempo de entrega das tarefas e
            aumentar a autonomia da empresa por meio de um sistema interno.
          </p>
        </div>
      </div>
    </section>
  )
}