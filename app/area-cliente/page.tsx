'use client'
import { useState, useEffect } from 'react'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import WhatsAppButton from '@/components/layout/WhatsAppButton'
import { Calendar, Clock, CheckCircle2, XCircle, Search } from 'lucide-react'
import { toast } from 'react-hot-toast'
import { formatDate, formatCurrency, CORES_STATUS, LABELS_STATUS } from '@/lib/utils'
import type { Agendamento } from '@/types'

export default function AreaClientePage() {
  const [email, setEmail] = useState('')
  const [emailInput, setEmailInput] = useState('')
  const [agendamentos, setAgendamentos] = useState<Agendamento[]>([])
  const [loading, setLoading] = useState(false)

  const buscarAgendamentos = async () => {
    if (!emailInput || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailInput)) {
      toast.error('Informe um e-mail válido')
      return
    }
    setLoading(true)
    try {
      const res = await fetch(`/api/agendamentos?clienteEmail=${encodeURIComponent(emailInput)}`)
      const data = await res.json()
      setAgendamentos(data.data || [])
      setEmail(emailInput)
      if ((data.data || []).length === 0) {
        toast('Nenhum agendamento encontrado para este e-mail.', { icon: 'ℹ️' })
      }
    } catch {
      toast.error('Erro ao buscar agendamentos')
    } finally {
      setLoading(false)
    }
  }

  const cancelar = async (id: string) => {
    if (!confirm('Confirma o cancelamento deste agendamento?')) return
    try {
      const res = await fetch(`/api/agendamentos/${id}`, { method: 'DELETE' })
      const data = await res.json()
      if (data.success) {
        toast.success('Agendamento cancelado')
        setAgendamentos(prev => prev.map(a => a.id === id ? { ...a, status: 'cancelado' } : a))
      } else {
        toast.error(data.error || 'Erro ao cancelar')
      }
    } catch {
      toast.error('Erro de conexão')
    }
  }

  const futuros = agendamentos.filter(a => a.data >= new Date().toISOString().split('T')[0] && a.status !== 'cancelado')
  const historico = agendamentos.filter(a => a.data < new Date().toISOString().split('T')[0] || a.status === 'cancelado')

  return (
    <>
      <Header />
      <main className="pt-24 pb-20 bg-spa-cream min-h-screen">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-10">
            <p className="section-subtitle">Área do Cliente</p>
            <h1 className="section-title">Meus Agendamentos</h1>
            <p className="text-gray-500 max-w-xl mx-auto">
              Consulte, gerencie e acompanhe seus agendamentos usando seu e-mail.
            </p>
          </div>

          {/* Search */}
          <div className="bg-white rounded-3xl shadow-md p-8 mb-8">
            <h2 className="font-serif text-xl font-bold text-spa-dark mb-4">Buscar por E-mail</h2>
            <div className="flex gap-3">
              <input
                type="email"
                value={emailInput}
                onChange={e => setEmailInput(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && buscarAgendamentos()}
                placeholder="seu@email.com.br"
                className="input-field flex-1"
              />
              <button
                onClick={buscarAgendamentos}
                disabled={loading}
                className="btn-primary shrink-0"
              >
                <Search className="w-4 h-4" />
                {loading ? 'Buscando...' : 'Buscar'}
              </button>
            </div>
          </div>

          {email && (
            <>
              {/* Upcoming */}
              {futuros.length > 0 && (
                <div className="mb-8">
                  <h2 className="font-serif text-xl font-bold text-spa-dark mb-4 flex items-center gap-2">
                    <Calendar className="w-5 h-5 text-spa-gold" /> Próximos Agendamentos
                  </h2>
                  <div className="space-y-4">
                    {futuros.map(a => (
                      <div key={a.id} className="bg-white rounded-2xl shadow-sm p-6 border-l-4 border-spa-gold">
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                          <div>
                            <h3 className="font-bold text-spa-dark text-lg">{a.servicoNome}</h3>
                            <p className="text-gray-500 text-sm">{a.profissionalNome}</p>
                            <div className="flex items-center gap-4 mt-2 text-sm text-gray-600">
                              <span className="flex items-center gap-1"><Calendar className="w-4 h-4 text-spa-gold" /> {formatDate(a.data)}</span>
                              <span className="flex items-center gap-1"><Clock className="w-4 h-4 text-spa-gold" /> {a.hora}</span>
                            </div>
                          </div>
                          <div className="flex items-center gap-3">
                            <span className={`badge ${CORES_STATUS[a.status]}`}>{LABELS_STATUS[a.status]}</span>
                            <span className="font-bold text-spa-gold">{formatCurrency(a.servicoPreco)}</span>
                            <button
                              onClick={() => cancelar(a.id)}
                              className="text-red-400 hover:text-red-600 p-2 rounded-lg hover:bg-red-50 transition-colors"
                              title="Cancelar agendamento"
                            >
                              <XCircle className="w-5 h-5" />
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* History */}
              {historico.length > 0 && (
                <div>
                  <h2 className="font-serif text-xl font-bold text-spa-dark mb-4 flex items-center gap-2">
                    <CheckCircle2 className="w-5 h-5 text-gray-400" /> Histórico
                  </h2>
                  <div className="space-y-3">
                    {historico.map(a => (
                      <div key={a.id} className="bg-white rounded-2xl p-5 border border-gray-100 opacity-75">
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                          <div>
                            <h3 className="font-semibold text-gray-700">{a.servicoNome}</h3>
                            <div className="flex items-center gap-3 text-sm text-gray-400 mt-1">
                              <span>{formatDate(a.data)} · {a.hora}</span>
                              <span>{a.profissionalNome}</span>
                            </div>
                          </div>
                          <div className="flex items-center gap-3">
                            <span className={`badge ${CORES_STATUS[a.status]}`}>{LABELS_STATUS[a.status]}</span>
                            <span className="text-gray-400 text-sm">{formatCurrency(a.servicoPreco)}</span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {agendamentos.length > 0 && (
                <div className="mt-8 text-center">
                  <a href="/agendamento" className="btn-primary">Novo Agendamento</a>
                </div>
              )}
            </>
          )}
        </div>
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  )
}
