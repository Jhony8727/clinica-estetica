export interface User {
  id: string
  nome: string
  email: string
  senha: string
  tipo: 'admin' | 'cliente'
  criadoEm: string
}

export interface Cliente {
  id: string
  nome: string
  telefone: string
  email: string
  observacoes?: string
  totalAtendimentos: number
  criadoEm: string
}

export interface Servico {
  id: string
  nome: string
  descricao: string
  preco: number
  duracao: number
  imagem: string
  categoria: string
  ativo: boolean
}

export interface Profissional {
  id: string
  nome: string
  especialidade: string
  foto: string
  bio: string
}

export interface Agendamento {
  id: string
  clienteId: string
  clienteNome: string
  clienteEmail: string
  clienteTelefone: string
  servicoId: string
  servicoNome: string
  servicoPreco: number
  profissionalId: string
  profissionalNome: string
  data: string
  hora: string
  status: 'confirmado' | 'cancelado' | 'concluido' | 'pendente'
  observacoes?: string
  criadoEm: string
}

export interface FinanceiroItem {
  id: string
  tipo: 'entrada' | 'saida'
  valor: number
  descricao: string
  data: string
  formaPagamento: 'dinheiro' | 'cartao' | 'pix'
  categoria: string
  agendamentoId?: string
}

export interface Depoimento {
  id: string
  nome: string
  foto: string
  texto: string
  nota: number
  servico: string
  data: string
}

export interface BlogPost {
  id: string
  titulo: string
  slug: string
  resumo: string
  conteudo: string
  imagem: string
  categoria: string
  autor: string
  data: string
  tags: string[]
}

export interface HorarioDisponivel {
  hora: string
  disponivel: boolean
}

export interface ApiResponse<T> {
  success: boolean
  data?: T
  error?: string
  message?: string
}

export interface DashboardStats {
  agendamentosHoje: number
  receitaSemanal: number
  totalClientes: number
  agendamentosMes: number
  receitaMensal: number
  cancelamentos: number
}
