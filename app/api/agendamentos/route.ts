import { NextRequest, NextResponse } from 'next/server'
import { getDb, generateId } from '@/lib/db'
import { requireAdmin } from '@/lib/auth'
import type { Agendamento } from '@/types'

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url)
  const data = searchParams.get('data')
  const clienteId = searchParams.get('clienteId')
  const status = searchParams.get('status')
  const token = request.headers.get('Authorization')?.replace('Bearer ', '') ||
    request.cookies.get('admin_token')?.value

  const db = getDb()
  let results = [...db.agendamentos]

  if (data) results = results.filter(a => a.data === data)
  if (clienteId) results = results.filter(a => a.clienteId === clienteId)
  if (status) results = results.filter(a => a.status === status)

  // Sort by date and time
  results.sort((a, b) => {
    const da = a.data + a.hora
    const db_ = b.data + b.hora
    return da.localeCompare(db_)
  })

  if (token) {
    const payload = await requireAdmin(new Request('http://x', { headers: { Authorization: `Bearer ${token}` } }))
    if (payload) {
      return NextResponse.json({ success: true, data: results })
    }
  }

  // Public – only expose non-sensitive fields for availability check
  const publicData = results.map(({ id, data, hora, servicoId, profissionalId, status }) => ({
    id, data, hora, servicoId, profissionalId, status,
  }))
  return NextResponse.json({ success: true, data: publicData })
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json() as Partial<Agendamento>

    const { clienteNome, clienteEmail, clienteTelefone, servicoId, profissionalId, data, hora } = body

    if (!clienteNome || !clienteEmail || !clienteTelefone || !servicoId || !profissionalId || !data || !hora) {
      return NextResponse.json({ success: false, error: 'Campos obrigatórios ausentes' }, { status: 400 })
    }

    // Basic email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(clienteEmail)) {
      return NextResponse.json({ success: false, error: 'Email inválido' }, { status: 400 })
    }

    const db = getDb()

    const servico = db.servicos.find(s => s.id === servicoId)
    if (!servico) {
      return NextResponse.json({ success: false, error: 'Serviço não encontrado' }, { status: 404 })
    }

    const profissional = db.profissionais.find(p => p.id === profissionalId)
    if (!profissional) {
      return NextResponse.json({ success: false, error: 'Profissional não encontrado' }, { status: 404 })
    }

    // Check slot availability
    const conflito = db.agendamentos.find(
      a => a.data === data && a.hora === hora && a.profissionalId === profissionalId && a.status !== 'cancelado'
    )
    if (conflito) {
      return NextResponse.json({ success: false, error: 'Horário já reservado para este profissional' }, { status: 409 })
    }

    // Upsert client
    let clienteExistente = db.clientes.find(c => c.email === clienteEmail)
    if (!clienteExistente) {
      clienteExistente = {
        id: generateId('c'),
        nome: clienteNome,
        telefone: clienteTelefone,
        email: clienteEmail,
        totalAtendimentos: 0,
        criadoEm: new Date().toISOString().split('T')[0],
      }
      db.clientes.push(clienteExistente)
    }

    const novoAgendamento: Agendamento = {
      id: generateId('a'),
      clienteId: clienteExistente.id,
      clienteNome,
      clienteEmail,
      clienteTelefone,
      servicoId,
      servicoNome: servico.nome,
      servicoPreco: servico.preco,
      profissionalId,
      profissionalNome: profissional.nome,
      data,
      hora,
      status: 'confirmado',
      observacoes: body.observacoes,
      criadoEm: new Date().toISOString().split('T')[0],
    }

    db.agendamentos.push(novoAgendamento)
    clienteExistente.totalAtendimentos += 1

    return NextResponse.json({ success: true, data: novoAgendamento, message: 'Agendamento realizado com sucesso!' }, { status: 201 })
  } catch {
    return NextResponse.json({ success: false, error: 'Erro interno do servidor' }, { status: 500 })
  }
}
