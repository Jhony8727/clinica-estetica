'use client'
import { useState, useEffect, useCallback } from 'react'
import dynamic from 'next/dynamic'
import { useForm } from 'react-hook-form'
import { toast } from 'react-hot-toast'
import { DollarSign, Plus, X, TrendingUp, TrendingDown, RefreshCw } from 'lucide-react'
import { formatCurrency, formatDate } from '@/lib/utils'
import type { FinanceiroItem } from '@/types'

const FinanceSummaryDoughnut = dynamic(
  () => import('@/components/admin/FinanceChart').then(m => ({ default: m.FinanceSummaryDoughnut })),
  { ssr: false, loading: () => <div className="h-56 shimmer rounded-xl" /> }
)
const RevenueBarChart = dynamic(
  () => import('@/components/admin/FinanceChart').then(m => ({ default: m.RevenueBarChart })),
  { ssr: false, loading: () => <div className="h-56 shimmer rounded-xl" /> }
)

interface FormData {
  tipo: 'entrada' | 'saida'
  valor: string
  descricao: string
  data: string
  formaPagamento: 'dinheiro' | 'cartao' | 'pix'
  categoria: string
}

export default function FinanceiroPage() {
  const [itens, setItens] = useState<FinanceiroItem[]>([])
  const [resumo, setResumo] = useState({ totalEntradas: 0, totalSaidas: 0, lucroLiquido: 0 })
  const [loading, setLoading] = useState(true)
  const [showModal, setShowModal] = useState(false)
  const [selectedMes, setSelectedMes] = useState(new Date().getMonth() + 1)
  const [selectedAno] = useState(new Date().getFullYear())
  const [chartData, setChartData] = useState({})

  const { register, handleSubmit, reset, formState: { errors } } = useForm<FormData>({
    defaultValues: { tipo: 'entrada', formaPagamento: 'pix', data: new Date().toISOString().split('T')[0] },
  })

  const getToken = () => localStorage.getItem('admin_token') || ''

  const fetchFinanceiro = useCallback(async () => {
    const token = getToken()
    setLoading(true)
    const res = await fetch(`/api/financeiro?mes=${selectedMes}&ano=${selectedAno}`, {
      headers: { Authorization: `Bearer ${token}` },
    })
    const data = await res.json()
    if (data.success) {
      setItens(data.data.itens || [])
      setResumo(data.data.resumo)
    }
    setLoading(false)
  }, [selectedMes, selectedAno])

  const fetchChart = useCallback(async () => {
    const token = getToken()
    const res = await fetch('/api/dashboard', { headers: { Authorization: `Bearer ${token}` } })
    const data = await res.json()
    if (data.success) setChartData(data.data.chartData)
  }, [])

  useEffect(() => { fetchFinanceiro(); fetchChart() }, [fetchFinanceiro, fetchChart])

  const onSubmit = async (data: FormData) => {
    const token = getToken()
    const res = await fetch('/api/financeiro', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
      body: JSON.stringify({ ...data, valor: parseFloat(data.valor) }),
    })
    const json = await res.json()
    if (json.success) {
      toast.success('Registro adicionado!')
      setShowModal(false)
      reset()
      fetchFinanceiro()
    } else {
      toast.error(json.error || 'Erro')
    }
  }

  const excluir = async (id: string) => {
    if (!confirm('Excluir este registro?')) return
    const token = getToken()
    const res = await fetch(`/api/financeiro?id=${id}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${token}` },
    })
    const data = await res.json()
    if (data.success) { toast.success('Excluído'); fetchFinanceiro() }
    else toast.error('Erro')
  }

  const meses = ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun', 'Jul', 'Ago', 'Set', 'Out', 'Nov', 'Dez']

  return (
    <div className="p-6 lg:p-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-6 gap-4">
        <div>
          <h1 className="font-serif text-2xl font-bold text-spa-dark">Gestão Financeira</h1>
          <p className="text-gray-500 text-sm mt-1">Controle de receitas e despesas</p>
        </div>
        <button onClick={() => { reset(); setShowModal(true) }} className="btn-primary">
          <Plus className="w-4 h-4" /> Novo Registro
        </button>
      </div>

      {/* Summary cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-6">
        <div className="bg-white rounded-2xl shadow-sm p-5 border-l-4 border-green-400">
          <div className="flex items-center gap-3 mb-1">
            <TrendingUp className="w-5 h-5 text-green-500" />
            <p className="text-gray-500 text-sm font-medium">Total de Receitas</p>
          </div>
          <p className="text-2xl font-bold text-green-600">{formatCurrency(resumo.totalEntradas)}</p>
        </div>
        <div className="bg-white rounded-2xl shadow-sm p-5 border-l-4 border-red-400">
          <div className="flex items-center gap-3 mb-1">
            <TrendingDown className="w-5 h-5 text-red-500" />
            <p className="text-gray-500 text-sm font-medium">Total de Despesas</p>
          </div>
          <p className="text-2xl font-bold text-red-600">{formatCurrency(resumo.totalSaidas)}</p>
        </div>
        <div className="bg-white rounded-2xl shadow-sm p-5 border-l-4 border-spa-gold">
          <div className="flex items-center gap-3 mb-1">
            <DollarSign className="w-5 h-5 text-spa-gold" />
            <p className="text-gray-500 text-sm font-medium">Lucro Líquido</p>
          </div>
          <p className={`text-2xl font-bold ${resumo.lucroLiquido >= 0 ? 'text-spa-gold' : 'text-red-600'}`}>
            {formatCurrency(resumo.lucroLiquido)}
          </p>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        <div className="lg:col-span-2 bg-white rounded-3xl shadow-sm p-6">
          <h2 className="font-serif text-lg font-bold text-spa-dark mb-4">Receitas vs Despesas (6 meses)</h2>
          <div className="h-56"><RevenueBarChart chartData={chartData} /></div>
        </div>
        <div className="bg-white rounded-3xl shadow-sm p-6 flex flex-col">
          <h2 className="font-serif text-lg font-bold text-spa-dark mb-4">Distribuição ({meses[selectedMes - 1]})</h2>
          <div className="flex-1 min-h-56">
            <FinanceSummaryDoughnut totalEntradas={resumo.totalEntradas} totalSaidas={resumo.totalSaidas} />
          </div>
        </div>
      </div>

      {/* Month filter */}
      <div className="bg-white rounded-3xl shadow-sm p-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
          <h2 className="font-serif text-lg font-bold text-spa-dark">Lançamentos</h2>
          <div className="flex flex-wrap gap-2">
            {meses.map((m, i) => (
              <button
                key={m}
                onClick={() => setSelectedMes(i + 1)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${selectedMes === i + 1 ? 'bg-spa-gold text-white' : 'bg-gray-100 text-gray-500 hover:bg-spa-beige'}`}
              >
                {m}
              </button>
            ))}
          </div>
        </div>

        {loading ? (
          <div className="space-y-3">{[1,2,3,4].map(i => <div key={i} className="h-14 shimmer rounded-xl" />)}</div>
        ) : itens.length === 0 ? (
          <div className="text-center py-10 text-gray-400">
            <DollarSign className="w-10 h-10 mx-auto mb-2 opacity-30" />
            <p>Nenhum lançamento neste mês</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-100">
                  {['Data', 'Descrição', 'Categoria', 'Pagamento', 'Tipo', 'Valor', ''].map(h => (
                    <th key={h} className="text-left py-3 px-3 text-gray-400 font-semibold text-xs uppercase">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {itens.map(item => (
                  <tr key={item.id} className="border-b border-gray-50 hover:bg-spa-cream transition-colors">
                    <td className="py-3 px-3 text-gray-500">{formatDate(item.data)}</td>
                    <td className="py-3 px-3 font-medium text-spa-dark">{item.descricao}</td>
                    <td className="py-3 px-3 text-gray-500">{item.categoria}</td>
                    <td className="py-3 px-3">
                      <span className="bg-gray-100 text-gray-600 px-2 py-0.5 rounded-full text-xs capitalize">{item.formaPagamento}</span>
                    </td>
                    <td className="py-3 px-3">
                      <span className={`badge ${item.tipo === 'entrada' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                        {item.tipo === 'entrada' ? '↑ Entrada' : '↓ Saída'}
                      </span>
                    </td>
                    <td className={`py-3 px-3 font-bold ${item.tipo === 'entrada' ? 'text-green-600' : 'text-red-500'}`}>
                      {item.tipo === 'entrada' ? '+' : '-'}{formatCurrency(item.valor)}
                    </td>
                    <td className="py-3 px-3">
                      <button onClick={() => excluir(item.id)} className="text-red-400 hover:text-red-600 p-1 rounded hover:bg-red-50 transition-colors">
                        <X className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Add modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-8 max-w-md w-full shadow-2xl">
            <div className="flex justify-between mb-5">
              <h3 className="font-serif text-xl font-bold text-spa-dark">Novo Lançamento</h3>
              <button onClick={() => setShowModal(false)} className="p-2 rounded-xl hover:bg-gray-100">
                <X className="w-5 h-5 text-gray-500" />
              </button>
            </div>
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">Tipo *</label>
                <select {...register('tipo')} className="input-field">
                  <option value="entrada">Entrada (Receita)</option>
                  <option value="saida">Saída (Despesa)</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">Valor (R$) *</label>
                <input type="number" step="0.01" min="0.01" {...register('valor', { required: 'Valor obrigatório' })} className="input-field" placeholder="0,00" />
                {errors.valor && <p className="text-red-500 text-xs mt-1">{errors.valor.message}</p>}
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">Descrição *</label>
                <input {...register('descricao', { required: 'Descrição obrigatória' })} className="input-field" placeholder="Ex: Atendimento – Nome cliente" />
                {errors.descricao && <p className="text-red-500 text-xs mt-1">{errors.descricao.message}</p>}
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1">Data *</label>
                  <input type="date" {...register('data', { required: true })} className="input-field" />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1">Pagamento *</label>
                  <select {...register('formaPagamento')} className="input-field">
                    <option value="pix">Pix</option>
                    <option value="cartao">Cartão</option>
                    <option value="dinheiro">Dinheiro</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">Categoria *</label>
                <select {...register('categoria', { required: true })} className="input-field">
                  {['Atendimento', 'Insumos', 'Fixo', 'Marketing', 'Equipamentos', 'Outros'].map(c => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
              </div>
              <div className="flex gap-3 pt-2">
                <button type="button" onClick={() => setShowModal(false)} className="btn-secondary flex-1 justify-center">Cancelar</button>
                <button type="submit" className="btn-primary flex-1 justify-center">Salvar</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
