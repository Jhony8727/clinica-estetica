'use client'
import { useState, useEffect, useCallback } from 'react'
import { useForm } from 'react-hook-form'
import { toast } from 'react-hot-toast'
import { Users, Search, Plus, X, Phone, Mail, Calendar } from 'lucide-react'
import { formatDate } from '@/lib/utils'
import type { Cliente } from '@/types'

export default function ClientesPage() {
  const [clientes, setClientes] = useState<Cliente[]>([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [showModal, setShowModal] = useState(false)
  const [selected, setSelected] = useState<Cliente | null>(null)

  const { register, handleSubmit, reset, formState: { errors } } = useForm<Omit<Cliente, 'id' | 'totalAtendimentos' | 'criadoEm'>>()

  const getToken = () => localStorage.getItem('admin_token') || ''

  const fetchClientes = useCallback(async (q = '') => {
    const token = getToken()
    const res = await fetch(`/api/clientes${q ? `?q=${encodeURIComponent(q)}` : ''}`, {
      headers: { Authorization: `Bearer ${token}` },
    })
    const data = await res.json()
    setClientes(data.data || [])
    setLoading(false)
  }, [])

  useEffect(() => { fetchClientes() }, [fetchClientes])

  const onSearch = (e: React.FormEvent) => {
    e.preventDefault()
    fetchClientes(search)
  }

  const onSubmit = async (data: Omit<Cliente, 'id' | 'totalAtendimentos' | 'criadoEm'>) => {
    const token = getToken()
    const res = await fetch('/api/clientes', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
      body: JSON.stringify(data),
    })
    const json = await res.json()
    if (json.success) {
      toast.success('Cliente cadastrado!')
      setShowModal(false)
      reset()
      fetchClientes()
    } else {
      toast.error(json.error || 'Erro ao cadastrar')
    }
  }

  return (
    <div className="p-6 lg:p-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-6 gap-4">
        <div>
          <h1 className="font-serif text-2xl font-bold text-spa-dark">Gestão de Clientes</h1>
          <p className="text-gray-500 text-sm mt-1">{clientes.length} clientes cadastradas</p>
        </div>
        <button onClick={() => { reset(); setShowModal(true) }} className="btn-primary">
          <Plus className="w-4 h-4" /> Nova Cliente
        </button>
      </div>

      {/* Search */}
      <form onSubmit={onSearch} className="flex gap-3 mb-6">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Buscar por nome, e-mail ou telefone..."
            className="input-field pl-10"
          />
        </div>
        <button type="submit" className="btn-primary py-2.5 px-6">Buscar</button>
        {search && (
          <button type="button" onClick={() => { setSearch(''); fetchClientes('') }} className="btn-secondary py-2.5 px-4">
            Limpar
          </button>
        )}
      </form>

      {/* Clients list */}
      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {[1,2,3,4,5,6].map(i => <div key={i} className="h-36 shimmer rounded-2xl" />)}
        </div>
      ) : clientes.length === 0 ? (
        <div className="text-center py-16 text-gray-400">
          <Users className="w-12 h-12 mx-auto mb-3 opacity-30" />
          <p>Nenhuma cliente encontrada</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {clientes.map(c => (
            <div
              key={c.id}
              onClick={() => setSelected(c)}
              className="bg-white rounded-2xl shadow-sm p-5 cursor-pointer hover:shadow-md hover:-translate-y-0.5 transition-all border border-transparent hover:border-spa-gold/20"
            >
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-full bg-spa-gold/20 flex items-center justify-center shrink-0">
                  <span className="text-spa-gold font-bold text-sm">{c.nome.charAt(0)}</span>
                </div>
                <div>
                  <p className="font-semibold text-spa-dark">{c.nome}</p>
                  <p className="text-xs text-gray-400">Cliente desde {formatDate(c.criadoEm)}</p>
                </div>
              </div>
              <div className="space-y-1.5 text-sm text-gray-500">
                <p className="flex items-center gap-2"><Phone className="w-3.5 h-3.5 text-spa-gold" /> {c.telefone}</p>
                <p className="flex items-center gap-2 truncate"><Mail className="w-3.5 h-3.5 text-spa-gold shrink-0" /> {c.email}</p>
                <p className="flex items-center gap-2"><Calendar className="w-3.5 h-3.5 text-spa-gold" /> {c.totalAtendimentos} atendimentos</p>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Client detail modal */}
      {selected && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-8 max-w-sm w-full shadow-2xl">
            <div className="flex justify-between mb-5">
              <h3 className="font-serif text-xl font-bold text-spa-dark">Dados da Cliente</h3>
              <button onClick={() => setSelected(null)} className="p-2 rounded-xl hover:bg-gray-100 transition-colors">
                <X className="w-5 h-5 text-gray-500" />
              </button>
            </div>
            <div className="space-y-3 text-sm">
              {[
                ['Nome', selected.nome],
                ['Telefone', selected.telefone],
                ['E-mail', selected.email],
                ['Atendimentos', selected.totalAtendimentos.toString()],
                ['Cliente desde', formatDate(selected.criadoEm)],
              ].map(([k, v]) => (
                <div key={k} className="flex justify-between border-b border-gray-50 pb-2">
                  <span className="text-gray-400">{k}</span>
                  <strong className="text-spa-dark">{v}</strong>
                </div>
              ))}
              {selected.observacoes && (
                <div className="bg-spa-cream rounded-xl p-3 mt-2">
                  <p className="text-xs text-gray-400 mb-1">Observações</p>
                  <p className="text-gray-600">{selected.observacoes}</p>
                </div>
              )}
            </div>
            <a
              href={`/agendamento`}
              className="btn-primary w-full justify-center mt-6 text-sm"
            >
              Novo Agendamento
            </a>
          </div>
        </div>
      )}

      {/* Add client modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-8 max-w-md w-full shadow-2xl">
            <div className="flex justify-between mb-5">
              <h3 className="font-serif text-xl font-bold text-spa-dark">Cadastrar Cliente</h3>
              <button onClick={() => setShowModal(false)} className="p-2 rounded-xl hover:bg-gray-100">
                <X className="w-5 h-5 text-gray-500" />
              </button>
            </div>
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">Nome *</label>
                <input {...register('nome', { required: 'Nome obrigatório' })} className="input-field" placeholder="Nome completo" />
                {errors.nome && <p className="text-red-500 text-xs mt-1">{errors.nome.message}</p>}
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">E-mail *</label>
                <input type="email" {...register('email', { required: 'E-mail obrigatório' })} className="input-field" placeholder="email@exemplo.com" />
                {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email.message}</p>}
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">Telefone *</label>
                <input {...register('telefone', { required: 'Telefone obrigatório' })} className="input-field" placeholder="(11) 99999-9999" />
                {errors.telefone && <p className="text-red-500 text-xs mt-1">{errors.telefone.message}</p>}
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">Observações</label>
                <textarea {...register('observacoes')} className="input-field resize-none" rows={2} placeholder="Alergias, preferências..." />
              </div>
              <div className="flex gap-3 pt-2">
                <button type="button" onClick={() => setShowModal(false)} className="btn-secondary flex-1 justify-center">Cancelar</button>
                <button type="submit" className="btn-primary flex-1 justify-center">Cadastrar</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
