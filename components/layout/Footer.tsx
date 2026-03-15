import Link from 'next/link'
import { Sparkles, MapPin, Phone, Mail, Instagram, Facebook, Clock } from 'lucide-react'

export default function Footer() {
  const clinicName = process.env.NEXT_PUBLIC_CLINIC_NAME || 'Bella Vita Estética'
  const address = process.env.NEXT_PUBLIC_CLINIC_ADDRESS || 'Rua das Flores, 123 – São Paulo/SP'
  const phone = process.env.NEXT_PUBLIC_CLINIC_PHONE || '(11) 99999-9999'
  const email = process.env.NEXT_PUBLIC_CLINIC_EMAIL || 'contato@bellavita.com.br'

  return (
    <footer className="bg-spa-dark text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Sparkles className="w-6 h-6 text-spa-gold" />
              <div>
                <span className="font-serif text-xl font-bold text-white">Bella Vita</span>
                <span className="block text-xs tracking-widest uppercase text-spa-gold">Estética</span>
              </div>
            </div>
            <p className="text-sm leading-relaxed text-gray-400">
              Cuidando da sua beleza e bem-estar com carinho, profissionalismo e técnicas exclusivas.
            </p>
            <div className="flex gap-3 mt-5">
              <a href="#" aria-label="Instagram" className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-spa-gold transition-colors">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="#" aria-label="Facebook" className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-spa-gold transition-colors">
                <Facebook className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Links */}
          <div>
            <h3 className="text-white font-semibold mb-4 tracking-wide">Navegação</h3>
            <ul className="space-y-2 text-sm">
              {[
                ['/', 'Início'], ['/sobre', 'Sobre Nós'], ['/servicos', 'Serviços'],
                ['/agendamento', 'Agendamento'], ['/blog', 'Blog'],
              ].map(([href, label]) => (
                <li key={href}>
                  <Link href={href} className="hover:text-spa-gold transition-colors">{label}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-white font-semibold mb-4 tracking-wide">Serviços</h3>
            <ul className="space-y-2 text-sm text-gray-400">
              {['Massagem Relaxante', 'Massagem Terapêutica', 'Drenagem Linfática', 'Limpeza de Pele', 'Tratamento Facial', 'Spa Relaxante'].map(s => (
                <li key={s}>{s}</li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-semibold mb-4 tracking-wide">Contato</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-spa-gold mt-0.5 shrink-0" />
                <span className="text-gray-400">{address}</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-spa-gold shrink-0" />
                <a href={`tel:${phone}`} className="text-gray-400 hover:text-spa-gold transition-colors">{phone}</a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-spa-gold shrink-0" />
                <a href={`mailto:${email}`} className="text-gray-400 hover:text-spa-gold transition-colors">{email}</a>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="w-4 h-4 text-spa-gold mt-0.5 shrink-0" />
                <div className="text-gray-400 text-xs leading-relaxed">
                  <p>Seg – Sex: 08h às 20h</p>
                  <p>Sábado: 08h às 18h</p>
                  <p>Domingo: Fechado</p>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-5 flex flex-col md:flex-row justify-between items-center gap-3 text-xs text-gray-500">
          <p>© {new Date().getFullYear()} {clinicName}. Todos os direitos reservados.</p>
          <div className="flex gap-4">
            <Link href="/privacidade" className="hover:text-spa-gold transition-colors">Privacidade</Link>
            <Link href="/termos" className="hover:text-spa-gold transition-colors">Termos de Uso</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
