import { NextRequest, NextResponse } from 'next/server'
import { getDb } from '@/lib/db'
import { requireAdmin } from '@/lib/auth'
import type { Servico } from '@/types'

export async function GET(request: NextRequest, { params }: { params: { id: string } }) {
  const admin = await requireAdmin(request)
  if (!admin) return NextResponse.json({ success: false, error: 'Não autorizado' }, { status: 401 })

  const db = getDb()
  const item = db.servicos.find(s => s.id === params.id)
  if (!item) return NextResponse.json({ success: false, error: 'Não encontrado' }, { status: 404 })
  return NextResponse.json({ success: true, data: item })
}

export async function PUT(request: NextRequest, { params }: { params: { id: string } }) {
  const admin = await requireAdmin(request)
  if (!admin) return NextResponse.json({ success: false, error: 'Não autorizado' }, { status: 401 })

  const db = getDb()
  const idx = db.servicos.findIndex(s => s.id === params.id)
  if (idx === -1) return NextResponse.json({ success: false, error: 'Não encontrado' }, { status: 404 })

  const body = await request.json() as Partial<Servico>
  db.servicos[idx] = { ...db.servicos[idx], ...body }
  return NextResponse.json({ success: true, data: db.servicos[idx] })
}

export async function DELETE(request: NextRequest, { params }: { params: { id: string } }) {
  const admin = await requireAdmin(request)
  if (!admin) return NextResponse.json({ success: false, error: 'Não autorizado' }, { status: 401 })

  const db = getDb()
  const idx = db.servicos.findIndex(s => s.id === params.id)
  if (idx === -1) return NextResponse.json({ success: false, error: 'Não encontrado' }, { status: 404 })

  db.servicos[idx].ativo = false
  return NextResponse.json({ success: true, message: 'Serviço desativado' })
}
