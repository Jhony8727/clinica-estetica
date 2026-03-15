import Link from 'next/link'
import { Calendar, Phone } from 'lucide-react'

export default function CtaSection() {
  const phone = process.env.NEXT_PUBLIC_CLINIC_PHONE || '(11) 99999-9999'
  const waNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '5511999999999'
  const waMsg = encodeURIComponent('Olá! Gostaria de agendar um horário na Bella Vita Estética. 😊')

  return (
    <section
      className="py-20 relative overflow-hidden"
      style={{ background: 'linear-gradient(135deg, #C4A35A 0%, #D4B896 50%, #8FBC8F 100%)' }}
    >
      <div className="absolute inset-0 bg-black/20" />
      <div className="relative max-w-3xl mx-auto px-4 sm:px-6 text-center">
        <p className="text-white/80 uppercase tracking-widest text-sm font-semibold mb-4">
          Pronta para se cuidar?
        </p>
        <h2 className="text-4xl md:text-5xl font-serif font-bold text-white mb-5">
          Agende Sua Sessão Hoje
        </h2>
        <p className="text-white/80 text-lg mb-10 leading-relaxed">
          Reserve seu horário online em minutos. Nossa equipe está pronta para oferecer
          a melhor experiência de bem-estar para você.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link href="/agendamento" className="bg-white text-spa-gold hover:bg-spa-cream font-bold px-8 py-4 rounded-full transition-all shadow-lg hover:shadow-xl inline-flex items-center gap-2 justify-center">
            <Calendar className="w-5 h-5" />
            Agendar Online
          </Link>
          <a
            href={`https://wa.me/${waNumber}?text=${waMsg}`}
            target="_blank"
            rel="noopener noreferrer"
            className="border-2 border-white text-white hover:bg-white hover:text-spa-gold font-bold px-8 py-4 rounded-full transition-all inline-flex items-center gap-2 justify-center"
          >
            <Phone className="w-5 h-5" />
            {phone}
          </a>
        </div>
      </div>
    </section>
  )
}
