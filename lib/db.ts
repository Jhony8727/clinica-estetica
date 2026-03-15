import bcrypt from 'bcryptjs'
import type {
  User, Cliente, Servico, Profissional,
  Agendamento, FinanceiroItem, Depoimento, BlogPost,
} from '@/types'

interface Database {
  users: User[]
  clientes: Cliente[]
  servicos: Servico[]
  profissionais: Profissional[]
  agendamentos: Agendamento[]
  financeiro: FinanceiroItem[]
  depoimentos: Depoimento[]
  blog: BlogPost[]
}

function initDatabase(): Database {
  const adminHash = bcrypt.hashSync('admin123', 10)

  const servicos: Servico[] = [
    {
      id: 's1', nome: 'Massagem Relaxante', categoria: 'Massagem', ativo: true, preco: 180, duracao: 60,
      descricao: 'Técnica suave que alivia a tensão muscular e proporciona relaxamento profundo do corpo e da mente, utilizando óleos essenciais aromáticos.',
      imagem: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=600&q=80',
    },
    {
      id: 's2', nome: 'Massagem Terapêutica', categoria: 'Massagem', ativo: true, preco: 210, duracao: 75,
      descricao: 'Focada em pontos de tensão específicos, alivia dores crônicas, melhora a postura e aumenta a mobilidade articular.',
      imagem: 'https://images.unsplash.com/photo-1552693673-1bf958298898?w=600&q=80',
    },
    {
      id: 's3', nome: 'Drenagem Linfática', categoria: 'Corporal', ativo: true, preco: 190, duracao: 60,
      descricao: 'Técnica manual que estimula a circulação linfática, reduz inchaço, combate a celulite e desintoxica o organismo.',
      imagem: 'https://images.unsplash.com/photo-1519823551278-64ac92734fb1?w=600&q=80',
    },
    {
      id: 's4', nome: 'Limpeza de Pele', categoria: 'Facial', ativo: true, preco: 150, duracao: 60,
      descricao: 'Limpeza profunda dos poros, remoção de cravos e células mortas, hidratação e revitalização da pele.',
      imagem: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=600&q=80',
    },
    {
      id: 's5', nome: 'Tratamento Facial', categoria: 'Facial', ativo: true, preco: 230, duracao: 75,
      descricao: 'Protocolo completo com ativo de alta performance para rejuvenescimento, firmeza e luminosidade da pele.',
      imagem: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=600&q=80',
    },
    {
      id: 's6', nome: 'Spa Relaxante Completo', categoria: 'Spa', ativo: true, preco: 380, duracao: 120,
      descricao: 'Experiência completa de spa incluindo esfoliação corporal, massagem relaxante, hidratação e aromaterapia.',
      imagem: 'https://images.unsplash.com/photo-1531299244174-d247dd4e5a66?w=600&q=80',
    },
  ]

  const profissionais: Profissional[] = [
    {
      id: 'p1', nome: 'Ana Carolina Silva', especialidade: 'Massoterapia e Estética Corporal',
      foto: 'https://randomuser.me/api/portraits/women/44.jpg',
      bio: 'Formada em Fisioterapia com especialização em Massoterapia. 8 anos de experiência em técnicas orientais e ocidentais.',
    },
    {
      id: 'p2', nome: 'Juliana Mendes', especialidade: 'Estética Facial e Dermato-funcional',
      foto: 'https://randomuser.me/api/portraits/women/68.jpg',
      bio: 'Esteticista com pós-graduação em Cosmetologia. Expert em tratamentos faciais e protocolos anti-aging.',
    },
    {
      id: 'p3', nome: 'Fernanda Costa', especialidade: 'Drenagem Linfática e Tratamentos Corporais',
      foto: 'https://randomuser.me/api/portraits/women/55.jpg',
      bio: 'Especialista em drenagem linfática manual pelo método Vodder. Certificada em técnicas de slimming e modelagem corporal.',
    },
  ]

  const clientes: Cliente[] = [
    { id: 'c1', nome: 'Maria Souza', telefone: '(11) 98765-4321', email: 'maria@email.com', totalAtendimentos: 8, criadoEm: '2024-01-15' },
    { id: 'c2', nome: 'Carla Oliveira', telefone: '(11) 99887-6543', email: 'carla@email.com', totalAtendimentos: 5, criadoEm: '2024-02-10' },
    { id: 'c3', nome: 'Patrícia Lima', telefone: '(11) 97654-3210', email: 'patricia@email.com', totalAtendimentos: 12, criadoEm: '2023-11-20' },
    { id: 'c4', nome: 'Fernanda Rocha', telefone: '(11) 96543-2109', email: 'fernanda@email.com', totalAtendimentos: 3, criadoEm: '2024-03-05' },
    { id: 'c5', nome: 'Juliana Santos', telefone: '(11) 95432-1098', email: 'juliana@email.com', totalAtendimentos: 7, criadoEm: '2024-01-28' },
    { id: 'c6', nome: 'Beatriz Ferreira', telefone: '(11) 94321-0987', email: 'beatriz@email.com', totalAtendimentos: 2, criadoEm: '2024-04-12' },
    { id: 'c7', nome: 'Camila Nunes', telefone: '(11) 93210-9876', email: 'camila@email.com', observacoes: 'Sensível a óleos essenciais', totalAtendimentos: 6, criadoEm: '2023-12-08' },
    { id: 'c8', nome: 'Larissa Barbosa', telefone: '(11) 92109-8765', email: 'larissa@email.com', totalAtendimentos: 4, criadoEm: '2024-02-22' },
  ]

  const today = new Date().toISOString().split('T')[0]
  const tomorrow = new Date(Date.now() + 86400000).toISOString().split('T')[0]
  const yesterday = new Date(Date.now() - 86400000).toISOString().split('T')[0]
  const dayAfter = new Date(Date.now() + 2 * 86400000).toISOString().split('T')[0]

  const agendamentos: Agendamento[] = [
    {
      id: 'a1', clienteId: 'c1', clienteNome: 'Maria Souza', clienteEmail: 'maria@email.com', clienteTelefone: '(11) 98765-4321',
      servicoId: 's1', servicoNome: 'Massagem Relaxante', servicoPreco: 180,
      profissionalId: 'p1', profissionalNome: 'Ana Carolina Silva',
      data: today, hora: '09:00', status: 'confirmado', criadoEm: today,
    },
    {
      id: 'a2', clienteId: 'c2', clienteNome: 'Carla Oliveira', clienteEmail: 'carla@email.com', clienteTelefone: '(11) 99887-6543',
      servicoId: 's4', servicoNome: 'Limpeza de Pele', servicoPreco: 150,
      profissionalId: 'p2', profissionalNome: 'Juliana Mendes',
      data: today, hora: '10:30', status: 'confirmado', criadoEm: today,
    },
    {
      id: 'a3', clienteId: 'c3', clienteNome: 'Patrícia Lima', clienteEmail: 'patricia@email.com', clienteTelefone: '(11) 97654-3210',
      servicoId: 's3', servicoNome: 'Drenagem Linfática', servicoPreco: 190,
      profissionalId: 'p3', profissionalNome: 'Fernanda Costa',
      data: today, hora: '14:00', status: 'confirmado', criadoEm: today,
    },
    {
      id: 'a4', clienteId: 'c4', clienteNome: 'Fernanda Rocha', clienteEmail: 'fernanda@email.com', clienteTelefone: '(11) 96543-2109',
      servicoId: 's5', servicoNome: 'Tratamento Facial', servicoPreco: 230,
      profissionalId: 'p2', profissionalNome: 'Juliana Mendes',
      data: tomorrow, hora: '09:00', status: 'confirmado', criadoEm: today,
    },
    {
      id: 'a5', clienteId: 'c5', clienteNome: 'Juliana Santos', clienteEmail: 'juliana@email.com', clienteTelefone: '(11) 95432-1098',
      servicoId: 's6', servicoNome: 'Spa Relaxante Completo', servicoPreco: 380,
      profissionalId: 'p1', profissionalNome: 'Ana Carolina Silva',
      data: tomorrow, hora: '15:00', status: 'confirmado', criadoEm: today,
    },
    {
      id: 'a6', clienteId: 'c6', clienteNome: 'Beatriz Ferreira', clienteEmail: 'beatriz@email.com', clienteTelefone: '(11) 94321-0987',
      servicoId: 's2', servicoNome: 'Massagem Terapêutica', servicoPreco: 210,
      profissionalId: 'p1', profissionalNome: 'Ana Carolina Silva',
      data: yesterday, hora: '11:00', status: 'concluido', criadoEm: yesterday,
    },
    {
      id: 'a7', clienteId: 'c7', clienteNome: 'Camila Nunes', clienteEmail: 'camila@email.com', clienteTelefone: '(11) 93210-9876',
      servicoId: 's1', servicoNome: 'Massagem Relaxante', servicoPreco: 180,
      profissionalId: 'p1', profissionalNome: 'Ana Carolina Silva',
      data: dayAfter, hora: '10:00', status: 'confirmado', criadoEm: today,
    },
    {
      id: 'a8', clienteId: 'c8', clienteNome: 'Larissa Barbosa', clienteEmail: 'larissa@email.com', clienteTelefone: '(11) 92109-8765',
      servicoId: 's4', servicoNome: 'Limpeza de Pele', servicoPreco: 150,
      profissionalId: 'p2', profissionalNome: 'Juliana Mendes',
      data: yesterday, hora: '16:00', status: 'cancelado', criadoEm: yesterday,
    },
  ]

  const financeiro: FinanceiroItem[] = [
    { id: 'f1', tipo: 'entrada', valor: 180, descricao: 'Massagem Relaxante – Maria Souza', data: yesterday, formaPagamento: 'pix', categoria: 'Atendimento', agendamentoId: 'a6' },
    { id: 'f2', tipo: 'entrada', valor: 210, descricao: 'Massagem Terapêutica – Beatriz Ferreira', data: yesterday, formaPagamento: 'cartao', categoria: 'Atendimento', agendamentoId: 'a6' },
    { id: 'f3', tipo: 'entrada', valor: 190, descricao: 'Drenagem Linfática – Patrícia Lima', data: today, formaPagamento: 'pix', categoria: 'Atendimento' },
    { id: 'f4', tipo: 'entrada', valor: 150, descricao: 'Limpeza de Pele – Carla Oliveira', data: today, formaPagamento: 'cartao', categoria: 'Atendimento' },
    { id: 'f5', tipo: 'saida', valor: 350, descricao: 'Produtos cosméticos – Reposição mensal', data: today, formaPagamento: 'cartao', categoria: 'Insumos' },
    { id: 'f6', tipo: 'saida', valor: 1200, descricao: 'Aluguel da clínica', data: today, formaPagamento: 'pix', categoria: 'Fixo' },
    { id: 'f7', tipo: 'entrada', valor: 380, descricao: 'Spa Relaxante Completo – Promoção', data: yesterday, formaPagamento: 'dinheiro', categoria: 'Atendimento' },
    { id: 'f8', tipo: 'saida', valor: 180, descricao: 'Material de limpeza', data: yesterday, formaPagamento: 'dinheiro', categoria: 'Insumos' },
    { id: 'f9', tipo: 'entrada', valor: 230, descricao: 'Tratamento Facial – Fernanda Rocha', data: dayAfter, formaPagamento: 'pix', categoria: 'Atendimento' },
    { id: 'f10', tipo: 'saida', valor: 500, descricao: 'Energia elétrica', data: yesterday, formaPagamento: 'cartao', categoria: 'Fixo' },
  ]

  const depoimentos: Depoimento[] = [
    {
      id: 'd1', nome: 'Maria Souza', foto: 'https://randomuser.me/api/portraits/women/11.jpg',
      texto: 'Experiência incrível! A massagem relaxante foi transformadora. O ambiente é lindo, as profissionais são atenciosas e saí renovada. Com certeza voltarei!',
      nota: 5, servico: 'Massagem Relaxante', data: '2024-02-15',
    },
    {
      id: 'd2', nome: 'Carla Oliveira', foto: 'https://randomuser.me/api/portraits/women/22.jpg',
      texto: 'Fiz o tratamento facial e minha pele ficou radiante! A Juliana é extremamente profissional e explicou cada passo do procedimento. Adorei!',
      nota: 5, servico: 'Tratamento Facial', data: '2024-03-02',
    },
    {
      id: 'd3', nome: 'Patrícia Lima', foto: 'https://randomuser.me/api/portraits/women/33.jpg',
      texto: 'Faço drenagem linfática mensalmente há quase um ano. Os resultados são visíveis e o atendimento é sempre excelente. Recomendo muito!',
      nota: 5, servico: 'Drenagem Linfática', data: '2024-01-20',
    },
    {
      id: 'd4', nome: 'Juliana Santos', foto: 'https://randomuser.me/api/portraits/women/44.jpg',
      texto: 'O pacote de spa foi um presente incrível para mim mesma. Duas horas de puro relaxamento e cuidado. Saí me sentindo uma nova pessoa!',
      nota: 5, servico: 'Spa Relaxante Completo', data: '2024-02-28',
    },
    {
      id: 'd5', nome: 'Beatriz Ferreira', foto: 'https://randomuser.me/api/portraits/women/55.jpg',
      texto: 'A massagem terapêutica resolveu minha dor nas costas que me incomodava há meses. A Ana Carolina é uma profissional excelente!',
      nota: 5, servico: 'Massagem Terapêutica', data: '2024-03-10',
    },
  ]

  const blog: BlogPost[] = [
    {
      id: 'b1', titulo: '5 Benefícios da Massagem Relaxante para o Cotidiano',
      slug: 'beneficios-massagem-relaxante',
      resumo: 'Descubra como a massagem relaxante pode transformar sua qualidade de vida, reduzindo o estresse e melhorando o bem-estar.',
      conteudo: 'A massagem relaxante vai muito além de um simples momento de prazer...',
      imagem: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=600&q=80',
      categoria: 'Massagens', autor: 'Ana Carolina Silva', data: '2024-03-01',
      tags: ['massagem', 'relaxamento', 'bem-estar', 'saúde'],
    },
    {
      id: 'b2', titulo: 'Cuidados Essenciais com a Pele no Inverno',
      slug: 'cuidados-pele-inverno',
      resumo: 'O frio resseca a pele e exige cuidados especiais. Veja dicas para manter a pele hidratada e saudável durante o inverno.',
      conteudo: 'Com a chegada do inverno, a pele tende a ficar mais seca...',
      imagem: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=600&q=80',
      categoria: 'Cuidados com a Pele', autor: 'Juliana Mendes', data: '2024-02-20',
      tags: ['pele', 'inverno', 'hidratação', 'skincare'],
    },
    {
      id: 'b3', titulo: 'Drenagem Linfática: Mitos e Verdades',
      slug: 'drenagem-linfatica-mitos-verdades',
      resumo: 'Esclareça as principais dúvidas sobre a drenagem linfática e descubra seus verdadeiros benefícios para a saúde.',
      conteudo: 'A drenagem linfática é um dos tratamentos mais procurados...',
      imagem: 'https://images.unsplash.com/photo-1519823551278-64ac92734fb1?w=600&q=80',
      categoria: 'Tratamentos Corporais', autor: 'Fernanda Costa', data: '2024-01-15',
      tags: ['drenagem', 'linfática', 'celulite', 'corpo'],
    },
    {
      id: 'b4', titulo: 'Como Criar uma Rotina de Autocuidado',
      slug: 'rotina-autocuidado',
      resumo: 'Aprenda a incorporar práticas de autocuidado no seu dia a dia para ter mais equilíbrio, saúde e felicidade.',
      conteudo: 'O autocuidado não é um luxo, é uma necessidade...',
      imagem: 'https://images.unsplash.com/photo-1531299244174-d247dd4e5a66?w=600&q=80',
      categoria: 'Bem-estar', autor: 'Ana Carolina Silva', data: '2024-03-12',
      tags: ['autocuidado', 'bem-estar', 'rotina', 'saúde mental'],
    },
  ]

  return {
    users: [
      { id: 'u1', nome: 'Administrador', email: 'admin@bellavita.com.br', senha: adminHash, tipo: 'admin', criadoEm: '2024-01-01' },
    ],
    clientes,
    servicos,
    profissionais,
    agendamentos,
    financeiro,
    depoimentos,
    blog,
  }
}

declare global {
  // eslint-disable-next-line no-var
  var __clinicaDb: Database | undefined
}

export function getDb(): Database {
  if (!global.__clinicaDb) {
    global.__clinicaDb = initDatabase()
  }
  return global.__clinicaDb
}

export function generateId(prefix: string): string {
  return `${prefix}${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
}
