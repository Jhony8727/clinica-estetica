import Image from 'next/image'
import Link from 'next/link'
import { CheckCircle2, ArrowRight } from 'lucide-react'

const diferenciais = [
  'Mais de 8 anos no mercado de estética',
  'Profissionais certificadas e experientes',
  'Produtos de marcas internacionais premium',
  'Ambiente tranquilo e acolhedor',
  'Sistema de agendamento online 24h',
  'Atendimento personalizado para cada cliente',
]

export default function AboutSection() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
          {/* Images */}
          <div className="relative">
            <div className="relative h-[480px] rounded-3xl overflow-hidden shadow-2xl">
              <Image
                src="https://images.unsplash.com/photo-1519823551278-64ac92734fb1?w=800&q=85"
                alt="Ambiente da Bella Vita Estética"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
            {/* Floating card */}
            <div className="absolute -bottom-5 -right-5 bg-spa-gold text-white rounded-2xl p-5 shadow-xl">
              <p className="text-3xl font-bold font-serif">500+</p>
              <p className="text-sm opacity-90">Clientes Satisfeitas</p>
            </div>
            {/* Second image */}
            <div className="absolute -top-5 -left-5 w-32 h-32 rounded-2xl overflow-hidden shadow-xl border-4 border-white">
              <Image
                src="https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=300&q=80"
                alt="Tratamento facial"
                fill
                className="object-cover"
                sizes="128px"
              />
            </div>
          </div>

          {/* Text */}
          <div>
            <p className="section-subtitle">Sobre Nós</p>
            <h2 className="section-title">Uma História de Cuidado e Beleza</h2>
            <p className="text-gray-500 leading-relaxed mb-4">
              A Bella Vita Estética nasceu do sonho de oferecer tratamentos de beleza e bem-estar
              de alta qualidade em um ambiente acolhedor e tranquilo. Fundada por Ana Carolina Silva,
              nossa clínica cresceu ao longo de 8 anos tornando-se referência em estética em São Paulo.
            </p>
            <p className="text-gray-500 leading-relaxed mb-8">
              Nossa filosofia é simples: cada cliente merece atenção individualizada. Por isso, todos
              os protocolos são personalizados, respeitando as necessidades únicas de cada pessoa.
            </p>

            <ul className="space-y-3 mb-8">
              {diferenciais.map(d => (
                <li key={d} className="flex items-center gap-3 text-gray-600">
                  <CheckCircle2 className="w-5 h-5 text-spa-sage shrink-0" />
                  <span>{d}</span>
                </li>
              ))}
            </ul>

            <Link href="/sobre" className="btn-primary inline-flex">
              Conheça Nossa História <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
