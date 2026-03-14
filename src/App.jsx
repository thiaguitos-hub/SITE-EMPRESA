import { useEffect, useState } from 'react'
import Header from './components/Header'
import LoginScreen from './components/LoginScreen'
import Sidebar from './components/Sidebar'
import DashboardSection from './sections/DashboardSection'
import NoticiasSection from './sections/NoticiasSection'
import RelatoriosSection from './sections/RelatoriosSection'
import TrilhasSection from './sections/Trilhassection'
import EquipeSection from './sections/EquipeSection'
import ConfigSection from './sections/ConfigSection'
import { mockData } from './data/mockData'

export default function App() {
  const [logado, setLogado] = useState(false)
  const [email, setEmail] = useState(mockData.usuario.email)
  const [senha, setSenha] = useState(mockData.usuario.senha)
  const [activeSection, setActiveSection] = useState('dashboard')

  const [noticias, setNoticias] = useState([])
  const [relatorios, setRelatorios] = useState([])

  useEffect(() => {
    fetchNoticias()
    fetchRelatorios()
  }, [])

  async function fetchNoticias() {
    const res = await fetch('http://127.0.0.1:8000/noticias')
    const data = await res.json()
    setNoticias(data)
  }

  async function fetchRelatorios() {
    const res = await fetch('http://127.0.0.1:8000/relatorios')
    const data = await res.json()
    setRelatorios(data)
  }

  function handleLogin(e) {
    e.preventDefault()

    if (
      email === mockData.usuario.email &&
      senha === mockData.usuario.senha
    ) {
      setLogado(true)
    } else {
      alert('E-mail ou senha incorretos.')
    }
  }

  function handleLogout() {
    setLogado(false)
  }

  function getTitle() {
    switch (activeSection) {
      case 'dashboard':
        return {
          title: 'Dashboard',
          subtitle: 'Visão geral do sistema e indicadores principais.',
        }
      case 'noticias':
        return {
          title: 'Notícias internas',
          subtitle: 'Comunicados, cadastro e edição de notícias.',
        }
      case 'relatorios':
        return {
          title: 'Relatórios',
          subtitle: 'Cadastro, edição e acompanhamento de relatórios.',
        }
      case 'trilhas':
        return {
          title: 'Trilha de conhecimento',
          subtitle: 'Capacitação e progresso dos colaboradores.',
        }
      case 'equipe':
        return {
          title: 'Equipe Scrum',
          subtitle: 'Papéis e responsabilidades do projeto.',
        }
      case 'config':
        return {
          title: 'Configurações',
          subtitle: 'Informações gerais do sistema.',
        }
      default:
        return {
          title: 'Sistema interno',
          subtitle: 'Painel principal.',
        }
    }
  }

  function renderSection() {
    switch (activeSection) {
      case 'dashboard':
        return <DashboardSection metricas={mockData.metricas} />
      case 'noticias':
        return (
          <NoticiasSection
            noticias={noticias}
            fetchNoticias={fetchNoticias}
          />
        )
      case 'relatorios':
        return (
          <RelatoriosSection
            relatorios={relatorios}
            fetchRelatorios={fetchRelatorios}
          />
        )
      case 'trilhas':
        return <TrilhasSection trilhas={mockData.trilhas} />
      case 'equipe':
        return <EquipeSection equipe={mockData.equipe} />
      case 'config':
        return (
          <ConfigSection
            empresa={mockData.empresa}
            slogan={mockData.slogan}
          />
        )
      default:
        return <DashboardSection metricas={mockData.metricas} />
    }
  }

  if (!logado) {
    return (
      <LoginScreen
        email={email}
        senha={senha}
        setEmail={setEmail}
        setSenha={setSenha}
        onLogin={handleLogin}
        empresa={mockData.empresa}
        slogan={mockData.slogan}
      />
    )
  }

  const header = getTitle()

  return (
    <div className="min-h-screen bg-slate-950 text-white lg:flex">
      <Sidebar
        activeSection={activeSection}
        setActiveSection={setActiveSection}
        empresa={mockData.empresa}
        onLogout={handleLogout}
      />

      <main className="flex-1 p-4 md:p-6 lg:p-8">
        <Header
          title={header.title}
          subtitle={header.subtitle}
          userName={mockData.usuario.nome}
        />
        {renderSection()}
      </main>
    </div>
  )
}