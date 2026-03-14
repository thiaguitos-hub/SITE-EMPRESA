export default function StatCard({ titulo, valor }) {
  return (
    <div className="rounded-3xl border border-white/10 bg-white/5 p-6 shadow-lg">
      <p className="text-sm text-slate-400">{titulo}</p>
      <h3 className="mt-3 text-3xl font-bold text-white">{valor}</h3>
    </div>
  )
}