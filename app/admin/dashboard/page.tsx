'use client'
import { useState, useEffect } from 'react'
import dynamic from 'next/dynamic'
import { Calendar, Users, DollarSign, TrendingUp, Clock, CheckCircle2 } from 'lucide-react'
import { formatCurrency, CORES_STATUS, LABELS_STATUS, formatDate } from '@/lib/utils'
import type { Agendamento } from '@/types'

const RevenueBarChart = dynamic(
  () => import('@/components/admin/FinanceChart').then(m => ({ default: m.RevenueBarChart })),
  { ssr: false, loading: () => <div className="h-64 shimmer rounded-xl" /> }
)

interface DashStats {
  agendamentosHoje: number
  agendamentosMes: number
  cancelamentos: number
  totalClientes: number
  receitaSemanal: number
  receitaMensal: number
}

export default function DashboardPage() {
  const [stats, setStats] = useState<DashStats | null>(null)
  const [chartData, setChartData] = useState({})
  const [agendamentosHoje, setAgendamentosHoje] = useState<Agendamento[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const token = localStorage.getItem('admin_token')
    fetch('/api/dashboard', { headers: { Authorization: `Bearer ${token}` } })
      .then(r => r.json())
      .then(d => {
        if (d.success) {
          setStats(d.data.stats)
          setChartData(d.data.chartData)
          setAgendamentosHoje(d.data.agendamentosHoje)
        }
      })
      .finally(() => setLoading(false))
  }, [])

  const statCards = stats ? [
    { label: 'Agendamentos Hoje', value: stats.agendamentosHoje, icon: Calendar, color: 'text-spa-gold', bg: 'bg-spa-gold/10' },
    { label: 'Agendamentos no Mês', value: stats.agendamentosMes, icon: TrendingUp, color: 'text-spa-sage-dark', bg: 'bg-spa-sage/10' },
    { label: 'Total de Clientes', value: stats.totalClientes, icon: Users, color: 'text-blue-500', bg: 'bg-blue-50' },
    { label: 'Receita Semanal', value: formatCurrency(stats.receitaSemanal), icon: DollarSign, color: 'text-green-500', bg: 'bg-green-50' },
    { label: 'Receita Mensal', value: formatCurrency(stats.receitaMensal), icon: TrendingUp, color: 'text-purple-500', bg: 'bg-purple-50' },
    { label: 'Cancelamentos (mês)', value: stats.cancelamentos, icon: Calendar, color: 'text-red-400', bg: 'bg-red-50' },
  ] : []

  return (
    <div className="p-6 lg:p-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="font-serif text-2xl font-bold text-spa-dark">Dashboard</h1>
        <p className="text-gray-500 text-sm mt-1">Visão geral da clínica – {new Date().toLocaleDateString('pt-BR', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}</p>
      </div>

      {/* Stats */}
      {loading ? (
        <div className="grid grid-cols-2 md:grid-cols-3 gap-5 mb-8">
          {Array.from({ length: 6 }).map((_, i) => <div key={i} className="h-28 shimmer rounded-2xl" />)}
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 gap-5 mb-8">
          {statCards.map(({ label, value, icon: Icon, color, bg }) => (
            <div key={label} className="bg-white rounded-2xl shadow-sm p-5 flex items-center gap-4">
              <div className={`w-12 h-12 rounded-xl ${bg} flex items-center justify-center shrink-0`}>
                <Icon className={`w-6 h-6 ${color}`} />
              </div>
              <div>
                <p className="text-gray-500 text-xs font-medium">{label}</p>
                <p className={`text-xl font-bold mt-0.5 ${color}`}>{value}</p>
              </div>
            </div>
          ))}
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Chart */}
        <div className="lg:col-span-2 bg-white rounded-3xl shadow-sm p-6">
          <h2 className="font-serif text-lg font-bold text-spa-dark mb-4">Receita vs Despesas (6 meses)</h2>
          <div className="h-64">
            {!loading && <RevenueBarChart chartData={chartData} />}
          </div>
        </div>

        {/* Today's schedule */}
        <div className="bg-white rounded-3xl shadow-sm p-6">
          <h2 className="font-serif text-lg font-bold text-spa-dark mb-4 flex items-center gap-2">
            <Clock className="w-5 h-5 text-spa-gold" /> Agenda de Hoje
          </h2>
          {loading ? (
            <div className="space-y-3">
              {[1, 2, 3].map(i => <div key={i} className="h-16 shimmer rounded-xl" />)}
            </div>
          ) : agendamentosHoje.length === 0 ? (
            <div className="text-center py-8 text-gray-400">
              <Calendar className="w-10 h-10 mx-auto mb-2 opacity-30" />
              <p className="text-sm">Nenhum agendamento para hoje</p>
            </div>
          ) : (
            <div className="space-y-3 max-h-72 overflow-y-auto">
              {agendamentosHoje.map(a => (
                <div key={a.id} className="flex items-start gap-3 p-3 rounded-xl bg-spa-cream hover:bg-spa-beige transition-colors">
                  <div className="text-center w-12 shrink-0">
                    <p className="text-spa-gold font-bold text-sm">{a.hora}</p>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-spa-dark text-sm truncate">{a.clienteNome}</p>
                    <p className="text-gray-500 text-xs truncate">{a.servicoNome}</p>
                    <p className="text-gray-400 text-xs">{a.profissionalNome.split(' ')[0]}</p>
                  </div>
                  <span className={`badge text-xs shrink-0 ${CORES_STATUS[a.status]}`}>
                    {LABELS_STATUS[a.status]}
                  </span>
                </div>
              ))}
            </div>
          )}
          <a href="/admin/agenda" className="mt-4 text-spa-gold font-semibold text-sm flex items-center gap-1 hover:gap-2 transition-all">
            Ver agenda completa →
          </a>
        </div>
      </div>
    </div>
  )
}
