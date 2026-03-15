import type { Metadata } from 'next'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import WhatsAppButton from '@/components/layout/WhatsAppButton'
import BookingForm from '@/components/booking/BookingForm'
import { Calendar, Clock, Shield } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Agendamento Online',
  description: 'Agende sua sessão de massagem ou tratamento estético online de forma rápida e fácil.',
}

export default function AgendamentoPage({
  searchParams,
}: {
  searchParams: { servico?: string }
}) {
  return (
    <>
      <Header />
      <main className="pt-24 pb-20 bg-spa-cream min-h-screen">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-10">
            <p className="section-subtitle">Agendamento Online</p>
            <h1 className="section-title">Reserve Sua Sessão</h1>
            <p className="text-gray-500 max-w-xl mx-auto">
              Preencha as informações abaixo e garanta seu horário em poucos minutos.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
            {/* Form */}
            <div className="lg:col-span-2 bg-white rounded-3xl shadow-lg p-8">
              <BookingForm initialServico={searchParams.servico || ''} />
            </div>

            {/* Info sidebar */}
            <div className="space-y-5">
              <div className="bg-white rounded-3xl shadow-sm p-6">
                <h3 className="font-serif text-lg font-bold text-spa-dark mb-4">Informações Úteis</h3>
                <ul className="space-y-4 text-sm text-gray-600">
                  <li className="flex items-start gap-3">
                    <Calendar className="w-5 h-5 text-spa-gold shrink-0 mt-0.5" />
                    <span>Cancele ou remarque com até 24h de antecedência sem nenhuma cobrança.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Clock className="w-5 h-5 text-spa-gold shrink-0 mt-0.5" />
                    <span>Chegue com 10 minutos de antecedência para garantir o tempo completo da sessão.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Shield className="w-5 h-5 text-spa-gold shrink-0 mt-0.5" />
                    <span>Seus dados estão protegidos e não serão compartilhados com terceiros.</span>
                  </li>
                </ul>
              </div>

              <div className="bg-spa-gold rounded-3xl p-6 text-white">
                <h3 className="font-serif text-lg font-bold mb-3">Horários de Atendimento</h3>
                <ul className="space-y-1.5 text-sm text-white/90">
                  <li className="flex justify-between"><span>Segunda a Sexta</span><strong>08h às 20h</strong></li>
                  <li className="flex justify-between"><span>Sábado</span><strong>08h às 18h</strong></li>
                  <li className="flex justify-between"><span>Domingo</span><strong>Fechado</strong></li>
                </ul>
              </div>

              <div className="bg-white rounded-3xl shadow-sm p-6">
                <h3 className="font-serif text-base font-bold text-spa-dark mb-3">Formas de Pagamento</h3>
                <div className="grid grid-cols-3 gap-2 text-center text-xs text-gray-500">
                  {['💵 Dinheiro', '💳 Cartão', '📲 Pix'].map(f => (
                    <div key={f} className="bg-spa-cream rounded-xl py-2 px-1 font-medium">{f}</div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  )
}
