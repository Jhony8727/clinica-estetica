import { NextRequest, NextResponse } from 'next/server'
import { getDb, generateId } from '@/lib/db'
import { requireAdmin } from '@/lib/auth'
import type { Cliente } from '@/types'

export async function GET(request: NextRequest) {
  const admin = await requireAdmin(request)
  if (!admin) return NextResponse.json({ success: false, error: 'Não autorizado' }, { status: 401 })

  const { searchParams } = new URL(request.url)
  const q = searchParams.get('q')?.toLowerCase()

  const db = getDb()
  let clientes = [...db.clientes]
  if (q) {
    clientes = clientes.filter(
      c => c.nome.toLowerCase().includes(q) || c.email.toLowerCase().includes(q) || c.telefone.includes(q)
    )
  }
  return NextResponse.json({ success: true, data: clientes })
}

export async function POST(request: NextRequest) {
  const admin = await requireAdmin(request)
  if (!admin) return NextResponse.json({ success: false, error: 'Não autorizado' }, { status: 401 })

  const body = await request.json() as Partial<Cliente>
  const { nome, telefone, email } = body

  if (!nome || !telefone || !email) {
    return NextResponse.json({ success: false, error: 'Nome, telefone e email são obrigatórios' }, { status: 400 })
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  if (!emailRegex.test(email)) {
    return NextResponse.json({ success: false, error: 'Email inválido' }, { status: 400 })
  }

  const db = getDb()
  const existente = db.clientes.find(c => c.email === email)
  if (existente) {
    return NextResponse.json({ success: false, error: 'Email já cadastrado' }, { status: 409 })
  }

  const novo: Cliente = {
    id: generateId('c'),
    nome,
    telefone,
    email,
    observacoes: body.observacoes,
    totalAtendimentos: 0,
    criadoEm: new Date().toISOString().split('T')[0],
  }
  db.clientes.push(novo)
  return NextResponse.json({ success: true, data: novo }, { status: 201 })
}
