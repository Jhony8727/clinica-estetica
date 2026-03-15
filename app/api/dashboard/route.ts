import { NextRequest, NextResponse } from 'next/server'
import { getDb } from '@/lib/db'
import { requireAdmin } from '@/lib/auth'

export async function GET(request: NextRequest) {
  const admin = await requireAdmin(request)
  if (!admin) return NextResponse.json({ success: false, error: 'Não autorizado' }, { status: 401 })

  const db = getDb()
  const hoje = new Date().toISOString().split('T')[0]
  const dataSeteDias = new Date(Date.now() - 7 * 86400000).toISOString().split('T')[0]
  const inicioMes = hoje.substring(0, 8) + '01'

  const agendamentos = db.agendamentos
  const financeiro = db.financeiro

  const agendamentosHoje = agendamentos.filter(a => a.data === hoje && a.status !== 'cancelado').length
  const agendamentosMes = agendamentos.filter(a => a.data >= inicioMes && a.status !== 'cancelado').length
  const cancelamentos = agendamentos.filter(a => a.data >= inicioMes && a.status === 'cancelado').length
  const totalClientes = db.clientes.length

  const receitaSemanal = financeiro
    .filter(f => f.tipo === 'entrada' && f.data >= dataSeteDias)
    .reduce((s, f) => s + f.valor, 0)

  const receitaMensal = financeiro
    .filter(f => f.tipo === 'entrada' && f.data >= inicioMes)
    .reduce((s, f) => s + f.valor, 0)

  // Monthly revenue last 6 months for chart
  const chartData: Record<string, { entradas: number; saidas: number }> = {}
  for (let i = 5; i >= 0; i--) {
    const d = new Date()
    d.setMonth(d.getMonth() - i)
    const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`
    chartData[key] = { entradas: 0, saidas: 0 }
  }

  for (const item of financeiro) {
    const key = item.data.substring(0, 7)
    if (chartData[key]) {
      if (item.tipo === 'entrada') chartData[key].entradas += item.valor
      else chartData[key].saidas += item.valor
    }
  }

  const agendamentosHojeDetalhes = agendamentos
    .filter(a => a.data === hoje)
    .sort((a, b) => a.hora.localeCompare(b.hora))

  return NextResponse.json({
    success: true,
    data: {
      stats: { agendamentosHoje, agendamentosMes, cancelamentos, totalClientes, receitaSemanal, receitaMensal },
      chartData,
      agendamentosHoje: agendamentosHojeDetalhes,
    },
  })
}
