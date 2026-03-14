export const mockData = {
  empresa: 'Solvion',
  slogan: 'Organização, autonomia e eficiência para a empresa',
  usuario: {
    email: 'admin@empresa.com',
    senha: '123456',
    nome: 'Administrador',
  },
  metricas: [
    { titulo: 'Redução da terceirização', valor: '60%' },
    { titulo: 'Tempo de atendimento', valor: '-45%' },
    { titulo: 'Disponibilidade', valor: '24h' },
    { titulo: 'Setores atendidos', valor: '5+' },
  ],
  noticias: [
    {
      id: 1,
      titulo: 'Novo fluxo interno reduz tempo de atendimento',
      resumo: 'A equipe identificou melhoria no processo de organização interna e ganhou mais autonomia.',
      data: '12/03/2026',
    },
    {
      id: 2,
      titulo: 'Trilha de conhecimento atualizada',
      resumo: 'Novos conteúdos foram liberados para treinamento dos colaboradores.',
      data: '11/03/2026',
    },
    {
      id: 3,
      titulo: 'Dashboard de relatórios recebeu melhorias',
      resumo: 'Agora é possível acompanhar indicadores principais em uma única tela.',
      data: '10/03/2026',
    },
  ],
  relatorios: [
    { id: 1, nome: 'Produtividade', setor: 'Operações', status: 'Atualizado hoje' },
    { id: 2, nome: 'Demandas internas', setor: 'TI', status: 'Em andamento' },
    { id: 3, nome: 'Indicadores estratégicos', setor: 'Gestão', status: 'Atualizado ontem' },
  ],
  trilhas: [
    { id: 1, titulo: 'Boas práticas do sistema', progresso: 80 },
    { id: 2, titulo: 'Segurança e LGPD', progresso: 55 },
    { id: 3, titulo: 'Uso de relatórios internos', progresso: 35 },
  ],
  equipe: [
    {
      papel: 'Product Owner',
      nome: 'Lorena S.',
      descricao: 'Define prioridades, organiza o backlog e garante foco no que gera mais valor.',
    },
    {
      papel: 'Scrum Master',
      nome: 'Guilherme S.',
      descricao: 'Facilita o Scrum, remove impedimentos e apoia a evolução contínua da equipe.',
    },
    {
      papel: 'Developers',
      nome: 'Luma F. • Giovani S. • Thiago G.',
      descricao: 'Desenvolvem funcionalidades, realizam testes e entregam valor a cada Sprint.',
    },
  ],
}