import { NextRequest, NextResponse } from 'next/server'
import { getDb, generateId } from '@/lib/db'
import { requireAdmin } from '@/lib/auth'
import type { Servico } from '@/types'

export async function GET() {
  const db = getDb()
  return NextResponse.json({ success: true, data: db.servicos.filter(s => s.ativo) })
}

export async function POST(request: NextRequest) {
  const admin = await requireAdmin(request)
  if (!admin) return NextResponse.json({ success: false, error: 'Não autorizado' }, { status: 401 })

  const body = await request.json() as Partial<Servico>
  const { nome, descricao, preco, duracao, imagem, categoria } = body

  if (!nome || !descricao || !preco || !duracao || !categoria) {
    return NextResponse.json({ success: false, error: 'Campos obrigatórios ausentes' }, { status: 400 })
  }

  const db = getDb()
  const novo: Servico = {
    id: generateId('s'),
    nome,
    descricao,
    preco: Number(preco),
    duracao: Number(duracao),
    imagem: imagem || 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=600&q=80',
    categoria,
    ativo: true,
  }
  db.servicos.push(novo)
  return NextResponse.json({ success: true, data: novo }, { status: 201 })
}
