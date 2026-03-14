import { useState } from 'react'

export default function NoticiasSection({ noticias, fetchNoticias }) {
  const [titulo, setTitulo] = useState('')
  const [resumo, setResumo] = useState('')
  const [data, setData] = useState('')
  const [editandoId, setEditandoId] = useState(null)

  function limparFormulario() {
    setTitulo('')
    setResumo('')
    setData('')
    setEditandoId(null)
  }

  async function handleSubmit(e) {
    e.preventDefault()

    if (!titulo.trim() || !resumo.trim() || !data.trim()) {
      alert('Preencha todos os campos da notícia.')
      return
    }

    const payload = { titulo, resumo, data }

    if (editandoId) {
      await fetch(`http://127.0.0.1:8000/noticias/${editandoId}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      })
    } else {
      await fetch('http://127.0.0.1:8000/noticias', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      })
    }

    limparFormulario()
    fetchNoticias()
  }

  function handleEditar(item) {
    setTitulo(item.titulo)
    setResumo(item.resumo)
    setData(item.data)
    setEditandoId(item.id)
  }

  async function handleExcluir(id) {
    const confirmar = window.confirm('Deseja excluir esta notícia?')
    if (!confirmar) return

    await fetch(`http://127.0.0.1:8000/noticias/${id}`, {
      method: 'DELETE',
    })

    if (editandoId === id) {
      limparFormulario()
    }

    fetchNoticias()
  }

  return (
    <section className="grid gap-6">
      <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
        <h3 className="text-2xl font-bold text-white">
          {editandoId ? 'Editar notícia' : 'Cadastrar notícia'}
        </h3>

        <form onSubmit={handleSubmit} className="mt-6 grid gap-4">
          <div>
            <label className="mb-2 block text-sm text-slate-300">Título</label>
            <input
              type="text"
              value={titulo}
              onChange={(e) => setTitulo(e.target.value)}
              className="w-full rounded-2xl border border-white/10 bg-slate-900 px-4 py-3 text-white outline-none"
              placeholder="Digite o título da notícia"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm text-slate-300">Resumo</label>
            <textarea
              value={resumo}
              onChange={(e) => setResumo(e.target.value)}
              className="min-h-[120px] w-full rounded-2xl border border-white/10 bg-slate-900 px-4 py-3 text-white outline-none"
              placeholder="Digite o resumo da notícia"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm text-slate-300">Data</label>
            <input
              type="text"
              value={data}
              onChange={(e) => setData(e.target.value)}
              className="w-full rounded-2xl border border-white/10 bg-slate-900 px-4 py-3 text-white outline-none"
              placeholder="Ex: 14/03/2026"
            />
          </div>

          <div className="flex flex-wrap gap-3">
            <button
              type="submit"
              className="rounded-2xl bg-cyan-400 px-5 py-3 font-bold text-slate-950"
            >
              {editandoId ? 'Salvar alteração' : 'Adicionar notícia'}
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
        {noticias.length === 0 ? (
          <div className="rounded-3xl border border-white/10 bg-white/5 p-6 text-slate-300">
            Nenhuma notícia cadastrada.
          </div>
        ) : (
          noticias.map((item) => (
            <div
              key={item.id}
              className="rounded-3xl border border-white/10 bg-white/5 p-6"
            >
              <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
                <h3 className="text-xl font-bold text-white">{item.titulo}</h3>
                <span className="text-sm text-cyan-300">{item.data}</span>
              </div>

              <p className="mt-3 text-slate-300">{item.resumo}</p>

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