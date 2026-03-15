import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import WhatsAppButton from '@/components/layout/WhatsAppButton'
import { Clock, DollarSign } from 'lucide-react'
import { formatCurrency } from '@/lib/utils'

export const metadata: Metadata = {
  title: 'Serviços',
  description: 'Conheça todos os serviços da Bella Vita: massagem relaxante, tratamentos faciais, drenagem linfática, spa e muito mais.',
}

const categorias = [
  {
    nome: 'Massagens',
    servicos: [
      {
        nome: 'Massagem Relaxante', preco: 180, duracao: 60,
        descricao: 'Técnica suave e contínua que alivia a tensão muscular acumulada, promove relaxamento profundo e reduz o estresse. Utilizamos óleos essenciais aromáticos de alta qualidade.',
        imagem: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=600&q=80',
        beneficios: ['Reduz estresse e ansiedade', 'Alivia tensão muscular', 'Melhora o sono', 'Estimula a circulação'],
      },
      {
        nome: 'Massagem Terapêutica', preco: 210, duracao: 75,
        descricao: 'Focada em pontos de tensão específicos, alivia dores crônicas, melhora a postura e aumenta a mobilidade articular. Ideal para quem sofre com dores nas costas, ombros e pescoço.',
        imagem: 'https://images.unsplash.com/photo-1552693673-1bf958298898?w=600&q=80',
        beneficios: ['Alivia dores crônicas', 'Melhora postura', 'Aumenta mobilidade', 'Reduz inflamações'],
      },
    ],
  },
  {
    nome: 'Tratamentos Corporais',
    servicos: [
      {
        nome: 'Drenagem Linfática', preco: 190, duracao: 60,
        descricao: 'Técnica manual suave que estimula a circulação do sistema linfático, reduzindo inchaço, combatendo a celulite e desintoxicando o organismo. Método Vodder adaptado.',
        imagem: 'https://images.unsplash.com/photo-1519823551278-64ac92734fb1?w=600&q=80',
        beneficios: ['Reduz inchaço', 'Combate celulite', 'Desintoxica o corpo', 'Melhora imunidade'],
      },
      {
        nome: 'Spa Relaxante Completo', preco: 380, duracao: 120,
        descricao: 'Experiência premium incluindo esfoliação corporal, banho de imersão aromático, massagem relaxante completa e hidratação corporal. Um ritual de luxo para você.',
        imagem: 'https://images.unsplash.com/photo-1531299244174-d247dd4e5a66?w=600&q=80',
        beneficios: ['Esfoliação renovadora', 'Hidratação profunda', 'Relaxamento total', 'Aromaterapia inclusa'],
      },
    ],
  },
  {
    nome: 'Estética Facial',
    servicos: [
      {
        nome: 'Limpeza de Pele', preco: 150, duracao: 60,
        descricao: 'Limpeza profunda e completa com vaporizador, extração de cravos e comedões, esfoliação e finalização com máscara hidratante personalizada para seu tipo de pele.',
        imagem: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=600&q=80',
        beneficios: ['Poros desobstruídos', 'Pele mais luminosa', 'Remove impurezas', 'Hidratação profunda'],
      },
      {
        nome: 'Tratamento Facial', preco: 230, duracao: 75,
        descricao: 'Protocolo completo personalizado com ativos de alta performance. Inclui análise de pele, limpeza, tonificação, séruns específicos e máscara de finalização para rejuvenescimento.',
        imagem: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=600&q=80',
        beneficios: ['Rejuvenescimento', 'Firmeza e elasticidade', 'Reduz manchas', 'Hidratação intensa'],
      },
    ],
  },
]

export default function ServicosPage() {
  return (
    <>
      <Header />
      <main>
        {/* Hero */}
        <section className="pt-32 pb-16 bg-gradient-to-br from-spa-beige to-white text-center">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <p className="section-subtitle">Nossos Tratamentos</p>
            <h1 className="section-title text-5xl mb-4">Serviços Exclusivos</h1>
            <p className="text-gray-500 text-xl max-w-2xl mx-auto">
              Cada tratamento é desenvolvido para proporcionar resultados visíveis e uma experiência inesquecível.
            </p>
          </div>
        </section>

        {/* Services by category */}
        {categorias.map(cat => (
          <section key={cat.nome} className="py-16 odd:bg-white even:bg-spa-cream">
            <div className="max-w-7xl mx-auto px-4 sm:px-6">
              <h2 className="font-serif text-2xl font-bold text-spa-dark mb-10 pb-3 border-b-2 border-spa-gold inline-block">
                {cat.nome}
              </h2>
              <div className="space-y-12">
                {cat.servicos.map((s, i) => (
                  <div key={s.nome} className={`grid grid-cols-1 lg:grid-cols-2 gap-10 items-center ${i % 2 !== 0 ? 'lg:flex-row-reverse' : ''}`}>
                    <div className={`relative h-72 rounded-3xl overflow-hidden shadow-xl ${i % 2 !== 0 ? 'lg:order-2' : ''}`}>
                      <Image src={s.imagem} alt={s.nome} fill className="object-cover" sizes="(max-width: 1024px) 100vw, 50vw" />
                    </div>
                    <div className={i % 2 !== 0 ? 'lg:order-1' : ''}>
                      <h3 className="font-serif text-2xl font-bold text-spa-dark mb-3">{s.nome}</h3>
                      <div className="flex items-center gap-6 mb-4">
                        <span className="flex items-center gap-1.5 text-gray-500 text-sm">
                          <Clock className="w-4 h-4 text-spa-gold" /> {s.duracao} minutos
                        </span>
                        <span className="flex items-center gap-1.5 text-spa-gold font-bold text-lg">
                          <DollarSign className="w-4 h-4" /> {formatCurrency(s.preco)}
                        </span>
                      </div>
                      <p className="text-gray-500 leading-relaxed mb-6">{s.descricao}</p>
                      <div className="grid grid-cols-2 gap-2 mb-8">
                        {s.beneficios.map(b => (
                          <div key={b} className="flex items-center gap-2 text-sm text-gray-600">
                            <span className="w-1.5 h-1.5 rounded-full bg-spa-gold shrink-0" />
                            {b}
                          </div>
                        ))}
                      </div>
                      <Link href={`/agendamento`} className="btn-primary">
                        Agendar {s.nome}
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        ))}
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  )
}
