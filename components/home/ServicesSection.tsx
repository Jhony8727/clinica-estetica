'use client'
import Image from 'next/image'
import Link from 'next/link'
import { Clock, DollarSign, ArrowRight } from 'lucide-react'
import { formatCurrency } from '@/lib/utils'
import type { Servico } from '@/types'

const servicosDestaque: Servico[] = [
  {
    id: 's1', nome: 'Massagem Relaxante', categoria: 'Massagem', ativo: true, preco: 180, duracao: 60,
    descricao: 'Técnica suave que alivia a tensão muscular e proporciona relaxamento profundo com óleos essenciais aromáticos.',
    imagem: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=600&q=80',
  },
  {
    id: 's3', nome: 'Drenagem Linfática', categoria: 'Corporal', ativo: true, preco: 190, duracao: 60,
    descricao: 'Estimula a circulação linfática, reduz inchaço e combate a celulite com técnica manual especializada.',
    imagem: 'https://images.unsplash.com/photo-1519823551278-64ac92734fb1?w=600&q=80',
  },
  {
    id: 's5', nome: 'Tratamento Facial', categoria: 'Facial', ativo: true, preco: 230, duracao: 75,
    descricao: 'Protocolo completo com ativos de alta performance para rejuvenescimento, firmeza e luminosidade da pele.',
    imagem: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=600&q=80',
  },
  {
    id: 's6', nome: 'Spa Relaxante Completo', categoria: 'Spa', ativo: true, preco: 380, duracao: 120,
    descricao: 'Experiência completa: esfoliação corporal, massagem relaxante, hidratação e aromaterapia.',
    imagem: 'https://images.unsplash.com/photo-1531299244174-d247dd4e5a66?w=600&q=80',
  },
]

export default function ServicesSection() {
  return (
    <section className="py-20 bg-spa-cream" id="servicos">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-14">
          <p className="section-subtitle">Nossos Serviços</p>
          <h2 className="section-title">Tratamentos Exclusivos para Você</h2>
          <p className="text-gray-500 max-w-2xl mx-auto text-lg">
            Cada tratamento é cuidadosamente elaborado para proporcionar os melhores resultados
            com técnicas modernas e produtos de alta qualidade.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {servicosDestaque.map(servico => (
            <div key={servico.id} className="bg-white rounded-2xl overflow-hidden shadow-md card-hover group">
              <div className="relative h-52 overflow-hidden">
                <Image
                  src={servico.imagem}
                  alt={servico.nome}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                />
                <div className="absolute top-3 left-3">
                  <span className="bg-spa-gold text-white text-xs font-bold px-3 py-1 rounded-full">
                    {servico.categoria}
                  </span>
                </div>
              </div>
              <div className="p-5">
                <h3 className="font-serif text-lg font-bold text-spa-dark mb-2">{servico.nome}</h3>
                <p className="text-gray-500 text-sm leading-relaxed mb-4 line-clamp-3">{servico.descricao}</p>
                <div className="flex items-center justify-between mb-4 text-sm text-gray-500">
                  <span className="flex items-center gap-1">
                    <Clock className="w-4 h-4 text-spa-gold" /> {servico.duracao} min
                  </span>
                  <span className="flex items-center gap-1 font-bold text-spa-gold text-base">
                    <DollarSign className="w-4 h-4" /> {formatCurrency(servico.preco)}
                  </span>
                </div>
                <Link
                  href={`/agendamento?servico=${servico.id}`}
                  className="btn-primary w-full justify-center text-sm py-2.5"
                >
                  Agendar Agora
                </Link>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-10">
          <Link href="/servicos" className="btn-secondary inline-flex items-center gap-2">
            Ver Todos os Serviços <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  )
}
