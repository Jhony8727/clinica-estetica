'use client'
import { useState } from 'react'
import Image from 'next/image'
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react'

const depoimentos = [
  {
    nome: 'Maria Souza', foto: 'https://randomuser.me/api/portraits/women/11.jpg',
    texto: 'Experiência incrível! A massagem relaxante foi transformadora. O ambiente é lindo, as profissionais são atenciosas e saí renovada. Com certeza voltarei!',
    nota: 5, servico: 'Massagem Relaxante',
  },
  {
    nome: 'Carla Oliveira', foto: 'https://randomuser.me/api/portraits/women/22.jpg',
    texto: 'Fiz o tratamento facial e minha pele ficou radiante! A Juliana é extremamente profissional e explicou cada passo. Resultado incrível!',
    nota: 5, servico: 'Tratamento Facial',
  },
  {
    nome: 'Patrícia Lima', foto: 'https://randomuser.me/api/portraits/women/33.jpg',
    texto: 'Faço drenagem linfática mensalmente há quase um ano. Os resultados são visíveis e o atendimento é sempre excelente. Recomendo muito!',
    nota: 5, servico: 'Drenagem Linfática',
  },
  {
    nome: 'Juliana Santos', foto: 'https://randomuser.me/api/portraits/women/44.jpg',
    texto: 'O pacote de spa foi um presente incrível para mim mesma. Duas horas de puro relaxamento. Saí me sentindo uma nova pessoa!',
    nota: 5, servico: 'Spa Relaxante Completo',
  },
  {
    nome: 'Beatriz Ferreira', foto: 'https://randomuser.me/api/portraits/women/55.jpg',
    texto: 'A massagem terapêutica resolveu minha dor nas costas que me incomodava há meses. A Ana Carolina é uma profissional excelente!',
    nota: 5, servico: 'Massagem Terapêutica',
  },
]

export default function Testimonials() {
  const [current, setCurrent] = useState(0)

  const prev = () => setCurrent(c => (c - 1 + depoimentos.length) % depoimentos.length)
  const next = () => setCurrent(c => (c + 1) % depoimentos.length)

  const visible = [
    depoimentos[current],
    depoimentos[(current + 1) % depoimentos.length],
    depoimentos[(current + 2) % depoimentos.length],
  ]

  return (
    <section className="py-20 bg-gradient-to-br from-spa-dark to-gray-900 relative overflow-hidden">
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 left-0 w-96 h-96 bg-spa-gold rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-spa-sage rounded-full blur-3xl translate-x-1/2 translate-y-1/2" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-14">
          <p className="text-spa-gold-light uppercase tracking-widest text-sm font-semibold mb-2">Depoimentos</p>
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-white mb-3">
            O que Nossas Clientes Dizem
          </h2>
          <p className="text-gray-400 max-w-xl mx-auto">
            Mais de 500 clientes já vivenciaram a experiência Bella Vita. Confira alguns relatos.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          {visible.map((dep, i) => (
            <div
              key={dep.nome + i}
              className={`bg-white/10 backdrop-blur rounded-2xl p-6 border border-white/10 transition-all duration-300 ${i === 0 ? 'md:scale-105 bg-white/15 border-spa-gold/30' : ''}`}
            >
              <Quote className="w-8 h-8 text-spa-gold mb-4 opacity-60" />
              <p className="text-gray-200 text-sm leading-relaxed mb-6 italic">"{dep.texto}"</p>
              <div className="flex items-center gap-3 border-t border-white/10 pt-4">
                <Image src={dep.foto} alt={dep.nome} width={44} height={44} className="rounded-full object-cover" />
                <div>
                  <p className="text-white font-semibold text-sm">{dep.nome}</p>
                  <p className="text-spa-gold text-xs">{dep.servico}</p>
                </div>
                <div className="ml-auto flex gap-0.5">
                  {Array.from({ length: dep.nota }).map((_, j) => (
                    <Star key={j} className="w-3 h-3 fill-spa-gold text-spa-gold" />
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="flex items-center justify-center gap-4">
          <button onClick={prev} className="w-10 h-10 rounded-full bg-white/10 hover:bg-spa-gold flex items-center justify-center text-white transition-colors" aria-label="Anterior">
            <ChevronLeft className="w-5 h-5" />
          </button>
          <div className="flex gap-2">
            {depoimentos.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrent(i)}
                className={`w-2 h-2 rounded-full transition-all ${i === current ? 'bg-spa-gold w-6' : 'bg-white/30'}`}
                aria-label={`Ir para depoimento ${i + 1}`}
              />
            ))}
          </div>
          <button onClick={next} className="w-10 h-10 rounded-full bg-white/10 hover:bg-spa-gold flex items-center justify-center text-white transition-colors" aria-label="Próximo">
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </section>
  )
}
