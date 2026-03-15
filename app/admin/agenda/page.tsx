'use client'
import { useState, useEffect, useCallback } from 'react'
import { Calendar, ChevronLeft, ChevronRight, Plus, X } from 'lucide-react'
import { toast } from 'react-hot-toast'
import { formatCurrency, CORES_STATUS, LABELS_STATUS } from '@/lib/utils'
import type { Agendamento } from '@/types'

function toDate(str: string) {
  const [y, m, d] = str.split('-').map(Number)
  return new Date(y, m - 1, d)
}

export default function AgendaPage() {
  const [currentDate, setCurrentDate] = useState(new Date())
  const [view, setView] = useState<'day' | 'week' | 'month'>('week')
  const [agendamentos, setAgendamentos] = useState<Agendamento[]>([])
  const [loading, setLoading] = useState(true)
  const [selectedAg, setSelectedAg] = useState<Agendamento | null>(null)

  const getToken = () => typeof window !== 'undefined' ? localStorage.getItem('admin_token') || '' : ''

  const fetchAgendamentos = useCallback(async () => {
    const token = getToken()
    const res = await fetch('/api/agendamentos', { headers: { Authorization: `Bearer ${token}` } })
    const data = await res.json()
    setAgendamentos(data.data || [])
    setLoading(false)
  }, [])

  useEffect(() => { fetchAgendamentos() }, [fetchAgendamentos])

  const cancelar = async (id: string) => {
    if (!confirm('Cancelar este agendamento?')) return
    const res = await fetch(`/api/agendamentos/${id}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${getToken()}` },
    })
    const data = await res.json()
    if (data.success) {
      toast.success('Cancelado')
      fetchAgendamentos()
      setSelectedAg(null)
    } else {
      toast.error(data.error || 'Erro')
    }
  }

  const confirmar = async (id: string) => {
    const res = await fetch(`/api/agendamentos/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${getToken()}` },
      body: JSON.stringify({ status: 'concluido' }),
    })
    const data = await res.json()
    if (data.success) {
      toast.success('Marcado como concluído')
      fetchAgendamentos()
      setSelectedAg(null)
    }
  }

  // Get date range for week view
  const getWeekDays = (d: Date) => {
    const start = new Date(d)
    start.setDate(d.getDate() - d.getDay() + 1)
    return Array.from({ length: 7 }, (_, i) => {
      const day = new Date(start)
      day.setDate(start.getDate() + i)
      return day
    })
  }

  const weekDays = getWeekDays(currentDate)
  const today = new Date().toISOString().split('T')[0]
  const todayAgs = agendamentos.filter(a => a.data === currentDate.toISOString().split('T')[0])
  const weekDayNames = ['Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb', 'Dom']

  const agByDate = (date: Date) => {
    const iso = date.toISOString().split('T')[0]
    return agendamentos.filter(a => a.data === iso)
  }

  return (
    <div className="p-6 lg:p-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-6 gap-4">
        <div>
          <h1 className="font-serif text-2xl font-bold text-spa-dark">Gerenciar Agenda</h1>
          <p className="text-gray-500 text-sm mt-1">{agendamentos.length} agendamentos no total</p>
        </div>
        <div className="flex gap-2">
          {(['day', 'week', 'month'] as const).map(v => (
            <button
              key={v}
              onClick={() => setView(v)}
              className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all ${view === v ? 'bg-spa-gold text-white' : 'bg-white text-gray-600 hover:bg-spa-beige'}`}
            >
              {v === 'day' ? 'Dia' : v === 'week' ? 'Semana' : 'Mês'}
            </button>
          ))}
        </div>
      </div>

      {/* Calendar navigation */}
      <div className="bg-white rounded-3xl shadow-sm p-6 mb-6">
        <div className="flex items-center justify-between mb-6">
          <button onClick={() => {
            const d = new Date(currentDate)
            d.setDate(d.getDate() - (view === 'week' ? 7 : 1))
            setCurrentDate(d)
          }} className="p-2 rounded-xl hover:bg-spa-beige transition-colors">
            <ChevronLeft className="w-5 h-5 text-gray-600" />
          </button>
          <h2 className="font-serif text-lg font-bold text-spa-dark">
            {view === 'week'
              ? `${weekDays[0].toLocaleDateString('pt-BR', { day: '2-digit', month: 'short' })} – ${weekDays[6].toLocaleDateString('pt-BR', { day: '2-digit', month: 'short', year: 'numeric' })}`
              : currentDate.toLocaleDateString('pt-BR', { day: 'numeric', month: 'long', year: 'numeric' })}
          </h2>
          <button onClick={() => {
            const d = new Date(currentDate)
            d.setDate(d.getDate() + (view === 'week' ? 7 : 1))
            setCurrentDate(d)
          }} className="p-2 rounded-xl hover:bg-spa-beige transition-colors">
            <ChevronRight className="w-5 h-5 text-gray-600" />
          </button>
        </div>

        {view === 'week' && (
          <div className="grid grid-cols-7 gap-2">
            {weekDays.map((day, i) => {
              const dayAgs = agByDate(day)
              const dayStr = day.toISOString().split('T')[0]
              const isToday = dayStr === today
              return (
                <div key={i} className={`min-h-28 rounded-2xl p-2 border-2 transition-colors ${isToday ? 'border-spa-gold bg-spa-gold/5' : 'border-transparent bg-gray-50'}`}>
                  <div className="text-center mb-2">
                    <p className="text-xs text-gray-400 font-medium">{weekDayNames[i]}</p>
                    <p className={`text-lg font-bold ${isToday ? 'text-spa-gold' : 'text-gray-700'}`}>{day.getDate()}</p>
                  </div>
                  <div className="space-y-1">
                    {dayAgs.slice(0, 3).map(a => (
                      <button
                        key={a.id}
                        onClick={() => setSelectedAg(a)}
                        className={`w-full text-left px-1.5 py-1 rounded-lg text-xs font-medium truncate transition-colors
                          ${a.status === 'confirmado' ? 'bg-green-100 text-green-700' :
                            a.status === 'concluido' ? 'bg-blue-100 text-blue-700' :
                            a.status === 'cancelado' ? 'bg-red-100 text-red-600' : 'bg-yellow-100 text-yellow-700'}`}
                      >
                        {a.hora} {a.clienteNome.split(' ')[0]}
                      </button>
                    ))}
                    {dayAgs.length > 3 && (
                      <p className="text-xs text-gray-400 text-center">+{dayAgs.length - 3} mais</p>
                    )}
                  </div>
                </div>
              )
            })}
          </div>
        )}

        {view === 'day' && (
          <div className="space-y-3">
            {todayAgs.length === 0 ? (
              <div className="text-center py-10 text-gray-400">
                <Calendar className="w-10 h-10 mx-auto mb-2 opacity-30" />
                <p>Nenhum agendamento neste dia</p>
              </div>
            ) : (
              todayAgs.sort((a, b) => a.hora.localeCompare(b.hora)).map(a => (
                <div
                  key={a.id}
                  onClick={() => setSelectedAg(a)}
                  className="flex items-center gap-4 p-4 rounded-2xl bg-spa-cream hover:bg-spa-beige cursor-pointer transition-colors"
                >
                  <div className="w-16 text-center">
                    <p className="text-spa-gold font-bold">{a.hora}</p>
                  </div>
                  <div className="flex-1">
                    <p className="font-semibold text-spa-dark">{a.clienteNome}</p>
                    <p className="text-gray-500 text-sm">{a.servicoNome} · {a.profissionalNome.split(' ')[0]}</p>
                  </div>
                  <span className={`badge ${CORES_STATUS[a.status]}`}>{LABELS_STATUS[a.status]}</span>
                  <span className="text-spa-gold font-bold">{formatCurrency(a.servicoPreco)}</span>
                </div>
              ))
            )}
          </div>
        )}
      </div>

      {/* All appointments table */}
      <div className="bg-white rounded-3xl shadow-sm p-6">
        <h2 className="font-serif text-lg font-bold text-spa-dark mb-4">Todos os Agendamentos</h2>
        {loading ? (
          <div className="space-y-3">{[1,2,3].map(i => <div key={i} className="h-16 shimmer rounded-xl" />)}</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-100">
                  {['Data', 'Hora', 'Cliente', 'Serviço', 'Profissional', 'Status', 'Valor', 'Ações'].map(h => (
                    <th key={h} className="text-left py-3 px-3 text-gray-400 font-semibold text-xs uppercase">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {agendamentos.slice(0, 20).map(a => (
                  <tr key={a.id} className="border-b border-gray-50 hover:bg-spa-cream transition-colors">
                    <td className="py-3 px-3 text-gray-600">{a.data}</td>
                    <td className="py-3 px-3 font-semibold text-spa-gold">{a.hora}</td>
                    <td className="py-3 px-3 font-medium text-spa-dark">{a.clienteNome}</td>
                    <td className="py-3 px-3 text-gray-500">{a.servicoNome}</td>
                    <td className="py-3 px-3 text-gray-500">{a.profissionalNome.split(' ').slice(0,2).join(' ')}</td>
                    <td className="py-3 px-3"><span className={`badge ${CORES_STATUS[a.status]}`}>{LABELS_STATUS[a.status]}</span></td>
                    <td className="py-3 px-3 text-spa-gold font-semibold">{formatCurrency(a.servicoPreco)}</td>
                    <td className="py-3 px-3">
                      <button onClick={() => setSelectedAg(a)} className="text-spa-gold hover:text-spa-gold-dark text-xs font-semibold">
                        Detalhes
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Detail modal */}
      {selectedAg && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-8 max-w-md w-full shadow-2xl">
            <div className="flex items-center justify-between mb-6">
              <h3 className="font-serif text-xl font-bold text-spa-dark">Detalhe do Agendamento</h3>
              <button onClick={() => setSelectedAg(null)} className="p-2 rounded-xl hover:bg-gray-100 transition-colors">
                <X className="w-5 h-5 text-gray-500" />
              </button>
            </div>
            <div className="space-y-3 text-sm mb-6">
              {[
                ['Cliente', selectedAg.clienteNome],
                ['Telefone', selectedAg.clienteTelefone],
                ['E-mail', selectedAg.clienteEmail],
                ['Serviço', selectedAg.servicoNome],
                ['Profissional', selectedAg.profissionalNome],
                ['Data', selectedAg.data],
                ['Horário', selectedAg.hora],
                ['Valor', formatCurrency(selectedAg.servicoPreco)],
                ['Status', LABELS_STATUS[selectedAg.status]],
              ].map(([k, v]) => (
                <div key={k} className="flex justify-between border-b border-gray-50 pb-2">
                  <span className="text-gray-400">{k}</span>
                  <strong className="text-spa-dark text-right">{v}</strong>
                </div>
              ))}
              {selectedAg.observacoes && (
                <div className="bg-spa-cream rounded-xl p-3">
                  <p className="text-gray-400 text-xs mb-1">Observações</p>
                  <p className="text-gray-600 text-sm">{selectedAg.observacoes}</p>
                </div>
              )}
            </div>
            <div className="flex gap-3">
              {selectedAg.status === 'confirmado' && (
                <>
                  <button onClick={() => confirmar(selectedAg.id)} className="btn-primary flex-1 justify-center text-sm py-2.5">
                    ✓ Concluir
                  </button>
                  <button onClick={() => cancelar(selectedAg.id)} className="flex-1 border-2 border-red-300 text-red-500 hover:bg-red-50 font-semibold py-2.5 rounded-full transition-colors text-sm">
                    ✕ Cancelar
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
