'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { useForm } from 'react-hook-form'
import { toast } from 'react-hot-toast'
import { Sparkles, Eye, EyeOff, Lock, Mail } from 'lucide-react'

interface LoginForm {
  email: string
  senha: string
}

export default function AdminLoginPage() {
  const router = useRouter()
  const [showPass, setShowPass] = useState(false)
  const [loading, setLoading] = useState(false)
  const { register, handleSubmit, formState: { errors } } = useForm<LoginForm>({
    defaultValues: { email: 'admin@bellavita.com.br' },
  })

  const onSubmit = async (data: LoginForm) => {
    setLoading(true)
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })
      const json = await res.json()
      if (json.success) {
        localStorage.setItem('admin_token', json.data.token)
        toast.success(`Bem-vinda, ${json.data.nome}!`)
        router.push('/admin/dashboard')
        router.refresh()
      } else {
        toast.error(json.error || 'Credenciais inválidas')
      }
    } catch {
      toast.error('Erro de conexão')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-spa-beige via-white to-spa-sage-light flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-spa-dark rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-xl">
            <Sparkles className="w-8 h-8 text-spa-gold" />
          </div>
          <h1 className="font-serif text-2xl font-bold text-spa-dark">Bella Vita Admin</h1>
          <p className="text-gray-500 text-sm mt-1">Painel de Administração</p>
        </div>

        {/* Form */}
        <div className="bg-white rounded-3xl shadow-xl p-8">
          <h2 className="font-serif text-xl font-bold text-spa-dark mb-6">Entrar na sua conta</h2>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">E-mail</label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="email"
                  {...register('email', { required: 'E-mail é obrigatório' })}
                  className="input-field pl-10"
                  placeholder="admin@bellavita.com.br"
                  autoComplete="email"
                />
              </div>
              {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email.message}</p>}
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">Senha</label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type={showPass ? 'text' : 'password'}
                  {...register('senha', { required: 'Senha é obrigatória' })}
                  className="input-field pl-10 pr-12"
                  placeholder="••••••••"
                  autoComplete="current-password"
                />
                <button
                  type="button"
                  onClick={() => setShowPass(s => !s)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                  aria-label="Mostrar/ocultar senha"
                >
                  {showPass ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
              {errors.senha && <p className="text-red-500 text-xs mt-1">{errors.senha.message}</p>}
            </div>

            <button type="submit" disabled={loading} className="btn-primary w-full justify-center py-3.5">
              {loading ? 'Entrando...' : 'Entrar no Painel'}
            </button>
          </form>

          <div className="mt-6 p-4 bg-spa-cream rounded-2xl text-center">
            <p className="text-xs text-gray-500 font-medium mb-1">Credenciais de demonstração</p>
            <p className="text-xs text-gray-600">Email: <strong>admin@bellavita.com.br</strong></p>
            <p className="text-xs text-gray-600">Senha: <strong>admin123</strong></p>
          </div>
        </div>
      </div>
    </div>
  )
}
