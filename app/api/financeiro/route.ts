import { NextRequest, NextResponse } from 'next/server'
import { getDb, generateId } from '@/lib/db'
import { requireAdmin } from '@/lib/auth'
import type { FinanceiroItem } from '@/types'

export async function GET(request: NextRequest) {
  const admin = await requireAdmin(request)
  if (!admin) return NextResponse.json({ success: false, error: 'Não autorizado' }, { status: 401 })

  const { searchParams } = new URL(request.url)
  const mes = searchParams.get('mes')
  const ano = searchParams.get('ano')

  const db = getDb()
  let itens = [...db.financeiro]

  if (mes && ano) {
    itens = itens.filter(f => {
      const d = new Date(f.data)
      return d.getMonth() + 1 === Number(mes) && d.getFullYear() === Number(ano)
    })
  } else if (ano) {
    itens = itens.filter(f => new Date(f.data).getFullYear() === Number(ano))
  }

  itens.sort((a, b) => b.data.localeCompare(a.data))

  const totalEntradas = itens.filter(i => i.tipo === 'entrada').reduce((s, i) => s + i.valor, 0)
  const totalSaidas = itens.filter(i => i.tipo === 'saida').reduce((s, i) => s + i.valor, 0)

  return NextResponse.json({
    success: true,
    data: {
      itens,
      resumo: {
        totalEntradas,
        totalSaidas,
        lucroLiquido: totalEntradas - totalSaidas,
      },
    },
  })
}

export async function POST(request: NextRequest) {
  const admin = await requireAdmin(request)
  if (!admin) return NextResponse.json({ success: false, error: 'Não autorizado' }, { status: 401 })

  const body = await request.json() as Partial<FinanceiroItem>
  const { tipo, valor, descricao, data, formaPagamento, categoria } = body

  if (!tipo || !valor || !descricao || !data || !formaPagamento || !categoria) {
    return NextResponse.json({ success: false, error: 'Campos obrigatórios ausentes' }, { status: 400 })
  }

  if (Number(valor) <= 0) {
    return NextResponse.json({ success: false, error: 'Valor deve ser positivo' }, { status: 400 })
  }

  const db = getDb()
  const novo: FinanceiroItem = {
    id: generateId('f'),
    tipo,
    valor: Number(valor),
    descricao,
    data,
    formaPagamento,
    categoria,
    agendamentoId: body.agendamentoId,
  }
  db.financeiro.push(novo)
  return NextResponse.json({ success: true, data: novo }, { status: 201 })
}

export async function DELETE(request: NextRequest) {
  const admin = await requireAdmin(request)
  if (!admin) return NextResponse.json({ success: false, error: 'Não autorizado' }, { status: 401 })

  const { searchParams } = new URL(request.url)
  const id = searchParams.get('id')
  if (!id) return NextResponse.json({ success: false, error: 'ID obrigatório' }, { status: 400 })

  const db = getDb()
  const idx = db.financeiro.findIndex(f => f.id === id)
  if (idx === -1) return NextResponse.json({ success: false, error: 'Não encontrado' }, { status: 404 })

  db.financeiro.splice(idx, 1)
  return NextResponse.json({ success: true, message: 'Registro removido' })
}
