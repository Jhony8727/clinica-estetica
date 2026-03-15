'use client'
import { useState, useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { toast } from 'react-hot-toast'
import { ChevronRight, ChevronLeft, CheckCircle2, Calendar, User, Clock } from 'lucide-react'
import Image from 'next/image'
import { horariosDisponiveis, formatCurrency } from '@/lib/utils'
import type { Servico, Profissional } from '@/types'

interface FormData {
  servicoId: string
  profissionalId: string
  data: string
  hora: string
  clienteNome: string
  clienteEmail: string
  clienteTelefone: string
  observacoes: string
}

const steps = ['Serviço', 'Data & Hora', 'Seus Dados', 'Confirmar']

export default function BookingForm({ initialServico = '' }: { initialServico?: string }) {
  const [step, setStep] = useState(0)
  const [servicos, setServicos] = useState<Servico[]>([])
  const [profissionais, setProfissionais] = useState<Profissional[]>([])
  const [horariosOcupados, setHorariosOcupados] = useState<string[]>([])
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)

  const { register, handleSubmit, watch, setValue, formState: { errors } } = useForm<FormData>({
    defaultValues: { servicoId: initialServico },
  })

  const watchedValues = watch()

  useEffect(() => {
    Promise.all([
      fetch('/api/servicos').then(r => r.json()),
      fetch('/api/profissionais').then(r => r.json()),
    ]).then(([s, p]) => {
      setServicos(s.data || [])
      setProfissionais(p.data || [])
    })
  }, [])

  useEffect(() => {
    if (watchedValues.data && watchedValues.profissionalId) {
      fetch(`/api/agendamentos?data=${watchedValues.data}&profissionalId=${watchedValues.profissionalId}`)
        .then(r => r.json())
        .then(d => {
          const ocupados = (d.data || []).filter((a: { status: string }) => a.status !== 'cancelado').map((a: { hora: string }) => a.hora)
          setHorariosOcupados(ocupados)
        })
    }
  }, [watchedValues.data, watchedValues.profissionalId])

  const selectedServico = servicos.find(s => s.id === watchedValues.servicoId)
  const selectedProf = profissionais.find(p => p.id === watchedValues.profissionalId)

  const onSubmit = async (data: FormData) => {
    setLoading(true)
    try {
      const res = await fetch('/api/agendamentos', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })
      const json = await res.json()
      if (json.success) {
        setSubmitted(true)
        toast.success('Agendamento confirmado com sucesso!')
      } else {
        toast.error(json.error || 'Erro ao realizar agendamento')
      }
    } catch {
      toast.error('Erro de conexão. Tente novamente.')
    } finally {
      setLoading(false)
    }
  }

  const todayStr = new Date().toISOString().split('T')[0]

  if (submitted) {
    return (
      <div className="text-center py-12 px-6">
        <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <CheckCircle2 className="w-10 h-10 text-green-500" />
        </div>
        <h3 className="font-serif text-2xl font-bold text-spa-dark mb-3">Agendamento Confirmado!</h3>
        <p className="text-gray-500 mb-2">
          Sua sessão de <strong>{selectedServico?.nome}</strong> foi agendada com sucesso.
        </p>
        <p className="text-gray-500 mb-8">
          Você receberá uma confirmação no e-mail <strong>{watchedValues.clienteEmail}</strong>.
        </p>
        <div className="bg-spa-cream rounded-2xl p-5 text-left max-w-sm mx-auto mb-8 space-y-2 text-sm">
          <div className="flex justify-between"><span className="text-gray-500">Serviço</span> <strong>{selectedServico?.nome}</strong></div>
          <div className="flex justify-between"><span className="text-gray-500">Profissional</span> <strong>{selectedProf?.nome}</strong></div>
          <div className="flex justify-between"><span className="text-gray-500">Data</span> <strong>{watchedValues.data}</strong></div>
          <div className="flex justify-between"><span className="text-gray-500">Horário</span> <strong>{watchedValues.hora}</strong></div>
        </div>
        <button onClick={() => { setSubmitted(false); setStep(0) }} className="btn-secondary">
          Fazer outro agendamento
        </button>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      {/* Steps indicator */}
      <div className="flex items-center justify-between mb-8 px-2">
        {steps.map((s, i) => (
          <div key={s} className="flex items-center gap-2">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-all
              ${i < step ? 'bg-spa-gold text-white' : i === step ? 'bg-spa-gold text-white scale-110 shadow-md' : 'bg-gray-100 text-gray-400'}`}>
              {i < step ? '✓' : i + 1}
            </div>
            <span className={`text-xs font-semibold hidden sm:block ${i === step ? 'text-spa-gold' : 'text-gray-400'}`}>{s}</span>
            {i < steps.length - 1 && (
              <div className={`w-8 md:w-16 h-0.5 mx-1 transition-all ${i < step ? 'bg-spa-gold' : 'bg-gray-200'}`} />
            )}
          </div>
        ))}
      </div>

      {/* Step 0: Select service */}
      {step === 0 && (
        <div>
          <h3 className="font-serif text-xl font-bold text-spa-dark mb-5 flex items-center gap-2">
            <span className="w-7 h-7 bg-spa-gold rounded-full text-white text-sm flex items-center justify-center">1</span>
            Escolha o Serviço
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {servicos.map(s => (
              <label
                key={s.id}
                className={`relative flex gap-4 p-4 rounded-2xl border-2 cursor-pointer transition-all
                  ${watchedValues.servicoId === s.id ? 'border-spa-gold bg-spa-gold/5' : 'border-gray-100 hover:border-spa-gold-light'}`}
              >
                <input type="radio" {...register('servicoId', { required: 'Escolha um serviço' })} value={s.id} className="sr-only" />
                <div className="relative w-16 h-16 rounded-xl overflow-hidden shrink-0">
                  <Image src={s.imagem} alt={s.nome} fill className="object-cover" sizes="64px" />
                </div>
                <div>
                  <p className="font-semibold text-spa-dark">{s.nome}</p>
                  <p className="text-xs text-gray-400 mb-1">{s.duracao} min · {formatCurrency(s.preco)}</p>
                  <p className="text-xs text-gray-500 line-clamp-2">{s.descricao}</p>
                </div>
                {watchedValues.servicoId === s.id && (
                  <CheckCircle2 className="absolute top-3 right-3 w-5 h-5 text-spa-gold" />
                )}
              </label>
            ))}
          </div>
          {errors.servicoId && <p className="text-red-500 text-sm mt-2">{errors.servicoId.message}</p>}
        </div>
      )}

      {/* Step 1: Select professional, date, time */}
      {step === 1 && (
        <div className="space-y-6">
          <h3 className="font-serif text-xl font-bold text-spa-dark mb-5 flex items-center gap-2">
            <span className="w-7 h-7 bg-spa-gold rounded-full text-white text-sm flex items-center justify-center">2</span>
            Data, Horário e Profissional
          </h3>

          {/* Professional */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-3">Profissional</label>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {profissionais.map(p => (
                <label
                  key={p.id}
                  className={`flex flex-col items-center gap-2 p-4 rounded-2xl border-2 cursor-pointer text-center transition-all
                    ${watchedValues.profissionalId === p.id ? 'border-spa-gold bg-spa-gold/5' : 'border-gray-100 hover:border-spa-gold-light'}`}
                >
                  <input type="radio" {...register('profissionalId', { required: 'Escolha uma profissional' })} value={p.id} className="sr-only" />
                  <Image src={p.foto} alt={p.nome} width={56} height={56} className="rounded-full object-cover border-2 border-spa-beige" />
                  <span className="text-sm font-semibold text-spa-dark">{p.nome.split(' ').slice(0, 2).join(' ')}</span>
                  <span className="text-xs text-gray-400">{p.especialidade}</span>
                </label>
              ))}
            </div>
            {errors.profissionalId && <p className="text-red-500 text-sm mt-1">{errors.profissionalId.message}</p>}
          </div>

          {/* Date */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2 flex items-center gap-2">
              <Calendar className="w-4 h-4 text-spa-gold" /> Data
            </label>
            <input
              type="date"
              {...register('data', { required: 'Escolha uma data' })}
              min={todayStr}
              className="input-field"
            />
            {errors.data && <p className="text-red-500 text-sm mt-1">{errors.data.message}</p>}
          </div>

          {/* Time */}
          {watchedValues.data && (
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-3 flex items-center gap-2">
                <Clock className="w-4 h-4 text-spa-gold" /> Horário Disponível
              </label>
              <div className="grid grid-cols-4 sm:grid-cols-6 gap-2">
                {horariosDisponiveis().map(h => {
                  const ocupado = horariosOcupados.includes(h)
                  return (
                    <label
                      key={h}
                      className={`text-center py-2 rounded-xl text-sm font-medium border-2 cursor-pointer transition-all
                        ${ocupado ? 'border-gray-100 text-gray-300 cursor-not-allowed bg-gray-50' :
                          watchedValues.hora === h ? 'border-spa-gold bg-spa-gold text-white' :
                          'border-gray-100 hover:border-spa-gold text-gray-600'}`}
                    >
                      <input
                        type="radio"
                        {...register('hora', { required: 'Escolha um horário' })}
                        value={h}
                        disabled={ocupado}
                        className="sr-only"
                      />
                      {h}
                    </label>
                  )
                })}
              </div>
              {errors.hora && <p className="text-red-500 text-sm mt-1">{errors.hora.message}</p>}
            </div>
          )}
        </div>
      )}

      {/* Step 2: Personal info */}
      {step === 2 && (
        <div className="space-y-4">
          <h3 className="font-serif text-xl font-bold text-spa-dark mb-5 flex items-center gap-2">
            <span className="w-7 h-7 bg-spa-gold rounded-full text-white text-sm flex items-center justify-center">3</span>
            Seus Dados
          </h3>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">Nome Completo *</label>
            <input
              {...register('clienteNome', { required: 'Nome é obrigatório', minLength: { value: 3, message: 'Nome muito curto' } })}
              className="input-field"
              placeholder="Seu nome completo"
            />
            {errors.clienteNome && <p className="text-red-500 text-sm mt-1">{errors.clienteNome.message}</p>}
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">E-mail *</label>
            <input
              type="email"
              {...register('clienteEmail', {
                required: 'E-mail é obrigatório',
                pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: 'E-mail inválido' }
              })}
              className="input-field"
              placeholder="seu@email.com.br"
            />
            {errors.clienteEmail && <p className="text-red-500 text-sm mt-1">{errors.clienteEmail.message}</p>}
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">Telefone / WhatsApp *</label>
            <input
              {...register('clienteTelefone', { required: 'Telefone é obrigatório' })}
              className="input-field"
              placeholder="(11) 99999-9999"
            />
            {errors.clienteTelefone && <p className="text-red-500 text-sm mt-1">{errors.clienteTelefone.message}</p>}
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">Observações (opcional)</label>
            <textarea
              {...register('observacoes')}
              rows={3}
              className="input-field resize-none"
              placeholder="Alergias, preferências ou qualquer informação adicional..."
            />
          </div>
        </div>
      )}

      {/* Step 3: Confirm */}
      {step === 3 && (
        <div>
          <h3 className="font-serif text-xl font-bold text-spa-dark mb-5 flex items-center gap-2">
            <span className="w-7 h-7 bg-spa-gold rounded-full text-white text-sm flex items-center justify-center">4</span>
            Confirmar Agendamento
          </h3>
          <div className="bg-spa-cream rounded-2xl p-6 space-y-3 text-sm">
            <div className="flex justify-between border-b border-gray-200 pb-3">
              <span className="text-gray-500 flex items-center gap-2"><User className="w-4 h-4" /> Cliente</span>
              <strong>{watchedValues.clienteNome}</strong>
            </div>
            <div className="flex justify-between border-b border-gray-200 pb-3">
              <span className="text-gray-500">Serviço</span>
              <strong>{selectedServico?.nome}</strong>
            </div>
            <div className="flex justify-between border-b border-gray-200 pb-3">
              <span className="text-gray-500">Profissional</span>
              <strong>{selectedProf?.nome}</strong>
            </div>
            <div className="flex justify-between border-b border-gray-200 pb-3">
              <span className="text-gray-500">Data</span>
              <strong>{watchedValues.data}</strong>
            </div>
            <div className="flex justify-between border-b border-gray-200 pb-3">
              <span className="text-gray-500">Horário</span>
              <strong>{watchedValues.hora}</strong>
            </div>
            <div className="flex justify-between border-b border-gray-200 pb-3">
              <span className="text-gray-500">Duração</span>
              <strong>{selectedServico?.duracao} minutos</strong>
            </div>
            <div className="flex justify-between text-base">
              <span className="text-gray-500 font-semibold">Valor</span>
              <strong className="text-spa-gold text-lg">{selectedServico ? formatCurrency(selectedServico.preco) : ''}</strong>
            </div>
          </div>
          <p className="text-xs text-gray-400 mt-4 text-center">
            Ao confirmar, você receberá um e-mail com os detalhes do agendamento.
          </p>
        </div>
      )}

      {/* Navigation buttons */}
      <div className="flex justify-between mt-8 gap-3">
        {step > 0 && (
          <button type="button" onClick={() => setStep(s => s - 1)} className="btn-secondary flex-1 sm:flex-none sm:px-8 justify-center">
            <ChevronLeft className="w-4 h-4" /> Voltar
          </button>
        )}
        {step < steps.length - 1 ? (
          <button
            type="button"
            onClick={() => {
              if (step === 0 && !watchedValues.servicoId) { toast.error('Escolha um serviço'); return }
              if (step === 1 && (!watchedValues.profissionalId || !watchedValues.data || !watchedValues.hora)) { toast.error('Preencha todos os campos'); return }
              if (step === 2 && (!watchedValues.clienteNome || !watchedValues.clienteEmail || !watchedValues.clienteTelefone)) { toast.error('Preencha seus dados'); return }
              setStep(s => s + 1)
            }}
            className="btn-primary flex-1 justify-center"
          >
            Continuar <ChevronRight className="w-4 h-4" />
          </button>
        ) : (
          <button type="submit" disabled={loading} className="btn-primary flex-1 justify-center">
            {loading ? 'Confirmando...' : 'Confirmar Agendamento ✓'}
          </button>
        )}
      </div>
    </form>
  )
}
