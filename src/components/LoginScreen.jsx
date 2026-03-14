import { Lock } from 'lucide-react'

export default function LoginScreen({
  email,
  senha,
  setEmail,
  setSenha,
  onLogin,
  empresa,
  slogan,
}) {
  return (
    <div className="min-h-screen bg-slate-950 text-white flex items-center justify-center px-4">
      <div className="w-full max-w-md rounded-3xl border border-white/10 bg-white/5 p-8 shadow-2xl backdrop-blur">
        <div className="mb-8 text-center">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-cyan-400 text-slate-950">
            <Lock size={28} />
          </div>
          <h1 className="text-3xl font-bold">{empresa}</h1>
          <p className="mt-2 text-slate-400">{slogan}</p>
        </div>

        <form onSubmit={onLogin} className="space-y-4">
          <div>
            <label className="mb-2 block text-sm text-slate-300">E-mail</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-2xl border border-white/10 bg-slate-900 px-4 py-3 text-white outline-none"
              placeholder="Digite seu e-mail"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm text-slate-300">Senha</label>
            <input
              type="password"
              value={senha}
              onChange={(e) => setSenha(e.target.value)}
              className="w-full rounded-2xl border border-white/10 bg-slate-900 px-4 py-3 text-white outline-none"
              placeholder="Digite sua senha"
            />
          </div>

          <button
            type="submit"
            className="w-full rounded-2xl bg-cyan-400 px-4 py-3 font-bold text-slate-950 transition hover:scale-[1.01]"
          >
            Entrar no sistema
          </button>
        </form>

        <p className="mt-5 text-center text-sm text-slate-500">
          Login demo: admin@empresa.com / 123456
        </p>
      </div>
    </div>
  )
}