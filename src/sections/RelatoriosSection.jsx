import { useState } from 'react'

export default function RelatoriosSection({ relatorios, fetchRelatorios }) {
  const [nome, setNome] = useState('')
  const [setor, setSetor] = useState('')
  const [status, setStatus] = useState('')
  const [editandoId, setEditandoId] = useState(null)

  function limparFormulario() {
    setNome('')
    setSetor('')
    setStatus('')
    setEditandoId(null)
  }

  async function handleSubmit(e) {
    e.preventDefault()

    if (!nome.trim() || !setor.trim() || !status.trim()) {
      alert('Preencha todos os campos do relatório.')
      return
    }

    const payload = { nome, setor, status }

    if (editandoId) {
      await fetch(`http://127.0.0.1:8000/relatorios/${editandoId}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      })
    } else {
      await fetch('http://127.0.0.1:8000/relatorios', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      })
    }

    limparFormulario()
    fetchRelatorios()
  }

  function handleEditar(item) {
    setNome(item.nome)
    setSetor(item.setor)
    setStatus(item.status)
    setEditandoId(item.id)
  }

  async function handleExcluir(id) {
    const confirmar = window.confirm('Deseja excluir este relatório?')
    if (!confirmar) return

    await fetch(`http://127.0.0.1:8000/relatorios/${id}`, {
      method: 'DELETE',
    })

    if (editandoId === id) {
      limparFormulario()
    }

    fetchRelatorios()
  }

  return (
    <section className="grid gap-6">
      <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
        <h3 className="text-2xl font-bold text-white">
          {editandoId ? 'Editar relatório' : 'Cadastrar relatório'}
        </h3>

        <form onSubmit={handleSubmit} className="mt-6 grid gap-4">
          <div>
            <label className="mb-2 block text-sm text-slate-300">Nome</label>
            <input
              type="text"
              value={nome}
              onChange={(e) => setNome(e.target.value)}
              className="w-full rounded-2xl border border-white/10 bg-slate-900 px-4 py-3 text-white outline-none"
              placeholder="Digite o nome do relatório"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm text-slate-300">Setor</label>
            <input
              type="text"
              value={setor}
              onChange={(e) => setSetor(e.target.value)}
              className="w-full rounded-2xl border border-white/10 bg-slate-900 px-4 py-3 text-white outline-none"
              placeholder="Ex: Operações"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm text-slate-300">Status</label>
            <input
              type="text"
              value={status}
              onChange={(e) => setStatus(e.target.value)}
              className="w-full rounded-2xl border border-white/10 bg-slate-900 px-4 py-3 text-white outline-none"
              placeholder="Ex: Atualizado hoje"
            />
          </div>

          <div className="flex flex-wrap gap-3">
            <button
              type="submit"
              className="rounded-2xl bg-cyan-400 px-5 py-3 font-bold text-slate-950"
            >
              {editandoId ? 'Salvar alteração' : 'Adicionar relatório'}
            </button>

            <button
              type="button"
              onClick={limparFormulario}
              className="rounded-2xl border border-white/10 bg-white/5 px-5 py-3 text-white"
            >
              Limpar
            </button>
          </div>
        </form>
      </div>

      <div className="grid gap-4">
        {relatorios.length === 0 ? (
          <div className="rounded-3xl border border-white/10 bg-white/5 p-6 text-slate-300">
            Nenhum relatório cadastrado.
          </div>
        ) : (
          relatorios.map((item) => (
            <div
              key={item.id}
              className="rounded-3xl border border-white/10 bg-white/5 p-6"
            >
              <h3 className="text-xl font-bold text-white">{item.nome}</h3>

              <div className="mt-3 flex flex-col gap-2 text-slate-300 md:flex-row md:gap-6">
                <span>Setor: {item.setor}</span>
                <span>Status: {item.status}</span>
              </div>

              <div className="mt-5 flex flex-wrap gap-3">
                <button
                  onClick={() => handleEditar(item)}
                  className="rounded-2xl bg-amber-400 px-4 py-2 font-semibold text-slate-950"
                >
                  Editar
                </button>

                <button
                  onClick={() => handleExcluir(item.id)}
                  className="rounded-2xl bg-red-500 px-4 py-2 font-semibold text-white"
                >
                  Excluir
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </section>
  )
}