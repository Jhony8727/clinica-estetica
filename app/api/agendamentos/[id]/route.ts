import { NextRequest, NextResponse } from 'next/server'
import { getDb } from '@/lib/db'
import { requireAdmin } from '@/lib/auth'

export async function GET(_req: NextRequest, { params }: { params: { id: string } }) {
  const db = getDb()
  const item = db.agendamentos.find(a => a.id === params.id)
  if (!item) return NextResponse.json({ success: false, error: 'Não encontrado' }, { status: 404 })
  return NextResponse.json({ success: true, data: item })
}

export async function PATCH(request: NextRequest, { params }: { params: { id: string } }) {
  const admin = await requireAdmin(request)
  if (!admin) return NextResponse.json({ success: false, error: 'Não autorizado' }, { status: 401 })

  const db = getDb()
  const idx = db.agendamentos.findIndex(a => a.id === params.id)
  if (idx === -1) return NextResponse.json({ success: false, error: 'Não encontrado' }, { status: 404 })

  const body = await request.json()
  const campos = ['status', 'data', 'hora', 'observacoes'] as const
  for (const campo of campos) {
    if (body[campo] !== undefined) {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      ;(db.agendamentos[idx] as any)[campo] = body[campo]
    }
  }

  return NextResponse.json({ success: true, data: db.agendamentos[idx] })
}

export async function DELETE(request: NextRequest, { params }: { params: { id: string } }) {
  const admin = await requireAdmin(request)
  if (!admin) return NextResponse.json({ success: false, error: 'Não autorizado' }, { status: 401 })

  const db = getDb()
  const idx = db.agendamentos.findIndex(a => a.id === params.id)
  if (idx === -1) return NextResponse.json({ success: false, error: 'Não encontrado' }, { status: 404 })

  db.agendamentos[idx].status = 'cancelado'
  return NextResponse.json({ success: true, message: 'Agendamento cancelado' })
}
