import { NextRequest, NextResponse } from 'next/server'
import { getDb } from '@/lib/db'
import { requireAdmin } from '@/lib/auth'

export async function GET(request: NextRequest, { params }: { params: { id: string } }) {
  const admin = await requireAdmin(request)
  if (!admin) return NextResponse.json({ success: false, error: 'Não autorizado' }, { status: 401 })

  const db = getDb()
  const cliente = db.clientes.find(c => c.id === params.id)
  if (!cliente) return NextResponse.json({ success: false, error: 'Não encontrado' }, { status: 404 })

  const historico = db.agendamentos.filter(a => a.clienteId === params.id)
  return NextResponse.json({ success: true, data: { ...cliente, historico } })
}

export async function PUT(request: NextRequest, { params }: { params: { id: string } }) {
  const admin = await requireAdmin(request)
  if (!admin) return NextResponse.json({ success: false, error: 'Não autorizado' }, { status: 401 })

  const db = getDb()
  const idx = db.clientes.findIndex(c => c.id === params.id)
  if (idx === -1) return NextResponse.json({ success: false, error: 'Não encontrado' }, { status: 404 })

  const body = await request.json()
  db.clientes[idx] = { ...db.clientes[idx], ...body }
  return NextResponse.json({ success: true, data: db.clientes[idx] })
}
