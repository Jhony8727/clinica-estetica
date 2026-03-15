'use client'
import { useState, useEffect, useCallback } from 'react'
import { useForm } from 'react-hook-form'
import { toast } from 'react-hot-toast'
import { Plus, X, Edit2, Scissors, CheckCircle, XCircle, Search } from 'lucide-react'
import { formatCurrency } from '@/lib/utils'
import type { Servico } from '@/types'

interface FormData {
  nome: string
  descricao: string
  preco: string
  duracao: string
  categoria: string
  imagem: string
}

export default function ServicosAdminPage() {
  const [servicos, setServicos] = useState<Servico[]>([])
  const [loading, setLoading] = useState(true)
  const [showModal, setShowModal] = useState(false)
  const [editando, setEditando] = useState<Servico | null>(null)
  const [queryStr, setQueryStr] = useState('')

  const { register, handleSubmit, reset, setValue, formState: { errors } } = useForm<FormData>({
    defaultValues: { categoria: 'Massagem', imagem: '/images/massagem-relaxante.jpg' },
  })

  const getToken = () => localStorage.getItem('admin_token') || ''

  const fetchServicos = useCallback(async () => {
    const res = await fetch('/api/servicos')
    const data = await res.json()
    if (data.success) setServicos(data.data)
    setLoading(false)
  }, [])

  useEffect(() => { fetchServicos() }, [fetchServicos])

  const openNew = () => {
    setEditando(null)
    reset({ categoria: 'Massagem', imagem: '/images/massagem-relaxante.jpg' })
    setShowModal(true)
  }

  const openEdit = (s: Servico) => {
    setEditando(s)
    setValue('nome', s.nome)
    setValue('descricao', s.descricao)
    setValue('preco', String(s.preco))
    setValue('duracao', String(s.duracao))
    setValue('categoria', s.categoria)
    setValue('imagem', s.imagem || '')
    setShowModal(true)
  }

  const onSubmit = async (data: FormData) => {
    const token = getToken()
    const payload = { ...data, preco: parseFloat(data.preco), duracao: parseInt(data.duracao) }
    if (editando) {
      const res = await fetch(`/api/servicos/${editando.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify(payload),
      })
      const json = await res.json()
      if (json.success) { toast.success('Serviço atualizado!'); setShowModal(false); fetchServicos() }
      else toast.error(json.error || 'Erro')
    } else {
      const res = await fetch('/api/servicos', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify(payload),
      })
      const json = await res.json()
      if (json.success) { toast.success('Serviço criado!'); setShowModal(false); fetchServicos() }
      else toast.error(json.error || 'Erro')
    }
  }

  const toggleAtivo = async (s: Servico) => {
    const token = getToken()
    const res = await fetch(`/api/servicos/${s.id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
      body: JSON.stringify({ ativo: !s.ativo }),
    })
    const data = await res.json()
    if (data.success) { toast.success(s.ativo ? 'Serviço desativado' : 'Serviço ativado'); fetchServicos() }
  }

  const excluir = async (id: string) => {
    if (!confirm('Excluir este serviço?')) return
    const token = getToken()
    const res = await fetch(`/api/servicos/${id}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${token}` },
    })
    const data = await res.json()
    if (data.success) { toast.success('Serviço excluído'); fetchServicos() }
    else toast.error(data.error || 'Erro')
  }

  const categorias = ['Massagem', 'Facial', 'Corporal', 'Spa', 'Outros']

  const filtered = servicos.filter(s =>
    !queryStr || s.nome.toLowerCase().includes(queryStr.toLowerCase()) || s.categoria.toLowerCase().includes(queryStr.toLowerCase())
  )

  return (
    <div className="p-6 lg:p-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-6 gap-4">
        <div>
          <h1 className="font-serif text-2xl font-bold text-spa-dark">Serviços</h1>
          <p className="text-gray-500 text-sm mt-1">Gerencie os serviços da clínica</p>
        </div>
        <button onClick={openNew} className="btn-primary">
          <Plus className="w-4 h-4" /> Novo Serviço
        </button>
      </div>

      {/* Search */}
      <div className="bg-white rounded-2xl shadow-sm p-4 mb-6 flex items-center gap-3">
        <Search className="w-5 h-5 text-gray-400 flex-shrink-0" />
        <input
          type="text"
          placeholder="Buscar por nome ou categoria..."
          value={queryStr}
          onChange={e => setQueryStr(e.target.value)}
          className="flex-1 outline-none text-spa-dark placeholder-gray-400 text-sm"
        />
        {queryStr && (
          <button onClick={() => setQueryStr('')} className="text-gray-400 hover:text-gray-600">
            <X className="w-4 h-4" />
          </button>
        )}
      </div>

      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
          {[1,2,3,4,5,6].map(i => <div key={i} className="h-64 shimmer rounded-3xl" />)}
        </div>
      ) : filtered.length === 0 ? (
        <div className="text-center py-14 text-gray-400 bg-white rounded-3xl shadow-sm">
          <Scissors className="w-12 h-12 mx-auto mb-3 opacity-30" />
          <p className="text-lg font-medium">Nenhum serviço encontrado</p>
          <p className="text-sm mt-1">Adicione um serviço para começar</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
          {filtered.map(s => (
            <div key={s.id} className={`bg-white rounded-3xl shadow-sm overflow-hidden ${!s.ativo ? 'opacity-60' : ''}`}>
              {/* image placeholder */}
              <div className="h-40 bg-gradient-to-br from-spa-beige to-spa-cream relative flex items-center justify-center">
                <Scissors className="w-12 h-12 text-spa-gold/50" />
                <span className={`absolute top-3 right-3 badge text-xs ${s.ativo ? 'bg-green-100 text-green-700' : 'bg-gray-200 text-gray-500'}`}>
                  {s.ativo ? 'Ativo' : 'Inativo'}
                </span>
                <span className="absolute top-3 left-3 bg-white/80 backdrop-blur-sm text-spa-gold text-xs font-semibold px-2 py-1 rounded-lg">
                  {s.categoria}
                </span>
              </div>

              <div className="p-4">
                <h3 className="font-serif text-base font-bold text-spa-dark">{s.nome}</h3>
                <p className="text-gray-500 text-sm mt-1 line-clamp-2 leading-relaxed">{s.descricao}</p>

                <div className="flex items-center justify-between mt-3 mb-4">
                  <div>
                    <p className="text-spa-gold font-bold text-lg">{formatCurrency(s.preco)}</p>
                    <p className="text-gray-400 text-xs">{s.duracao} min</p>
                  </div>
                </div>

                <div className="flex gap-2">
                  <button onClick={() => openEdit(s)} className="flex-1 btn-secondary py-2 text-xs justify-center">
                    <Edit2 className="w-3 h-3" /> Editar
                  </button>
                  <button
                    onClick={() => toggleAtivo(s)}
                    title={s.ativo ? 'Desativar' : 'Ativar'}
                    className="p-2 rounded-xl border border-gray-200 hover:bg-spa-beige transition-colors"
                  >
                    {s.ativo ? <XCircle className="w-4 h-4 text-red-400" /> : <CheckCircle className="w-4 h-4 text-green-500" />}
                  </button>
                  <button
                    onClick={() => excluir(s.id)}
                    title="Excluir"
                    className="p-2 rounded-xl border border-gray-200 hover:bg-red-50 transition-colors"
                  >
                    <X className="w-4 h-4 text-red-400" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Create / Edit modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-8 max-w-lg w-full shadow-2xl max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between mb-5">
              <h3 className="font-serif text-xl font-bold text-spa-dark">
                {editando ? 'Editar Serviço' : 'Novo Serviço'}
              </h3>
              <button onClick={() => setShowModal(false)} className="p-2 rounded-xl hover:bg-gray-100">
                <X className="w-5 h-5 text-gray-500" />
              </button>
            </div>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">Nome *</label>
                <input {...register('nome', { required: 'Nome obrigatório' })} className="input-field" placeholder="Ex: Massagem Relaxante" />
                {errors.nome && <p className="text-red-500 text-xs mt-1">{errors.nome.message}</p>}
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">Descrição *</label>
                <textarea rows={3} {...register('descricao', { required: 'Descrição obrigatória' })} className="input-field resize-none" placeholder="Descreva o serviço..." />
                {errors.descricao && <p className="text-red-500 text-xs mt-1">{errors.descricao.message}</p>}
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1">Preço (R$) *</label>
                  <input type="number" step="0.01" min="0" {...register('preco', { required: 'Preço obrigatório' })} className="input-field" placeholder="0,00" />
                  {errors.preco && <p className="text-red-500 text-xs mt-1">{errors.preco.message}</p>}
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1">Duração (min) *</label>
                  <input type="number" min="10" {...register('duracao', { required: 'Duração obrigatória' })} className="input-field" placeholder="60" />
                  {errors.duracao && <p className="text-red-500 text-xs mt-1">{errors.duracao.message}</p>}
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">Categoria *</label>
                <select {...register('categoria', { required: true })} className="input-field">
                  {categorias.map(c => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">URL da Imagem</label>
                <input {...register('imagem')} className="input-field" placeholder="/images/servico.jpg" />
              </div>

              <div className="flex gap-3 pt-2">
                <button type="button" onClick={() => setShowModal(false)} className="btn-secondary flex-1 justify-center">Cancelar</button>
                <button type="submit" className="btn-primary flex-1 justify-center">
                  {editando ? 'Atualizar' : 'Criar Serviço'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
