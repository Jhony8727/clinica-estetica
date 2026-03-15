'use client'
import Link from 'next/link'
import Image from 'next/image'
import { ChevronDown, Star, Calendar } from 'lucide-react'

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="https://images.unsplash.com/photo-1519823551278-64ac92734fb1?w=1920&q=85"
          alt="Ambiente relaxante de spa"
          fill
          className="object-cover"
          priority
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-black/70 via-black/50 to-transparent" />
      </div>

      {/* Decorative elements */}
      <div className="absolute top-1/4 right-10 w-64 h-64 rounded-full bg-spa-gold/10 blur-3xl" />
      <div className="absolute bottom-1/3 left-10 w-48 h-48 rounded-full bg-spa-sage/10 blur-3xl" />

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto pt-20">
        <p className="text-spa-gold-light uppercase tracking-widest text-sm font-semibold mb-4 animate-pulse">
          ✦ Bem-vindo ao seu refúgio de bem-estar ✦
        </p>
        <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight">
          Redescubra o <br />
          <em className="text-spa-gold-light not-italic">Equilíbrio Perfeito</em>
        </h1>
        <p className="text-gray-200 text-lg md:text-xl mb-10 max-w-2xl mx-auto leading-relaxed">
          Tratamentos exclusivos de estética e massagem que renovam corpo, mente e espírito.
          Profissionais dedicadas ao seu bem-estar total.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
          <Link href="/agendamento" className="btn-primary text-base py-4 px-8">
            <Calendar className="w-5 h-5" />
            Agendar Horário
          </Link>
          <Link href="/servicos" className="btn-outline-white text-base py-4 px-8">
            Conhecer Serviços
          </Link>
        </div>

        {/* Social proof */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-6 text-white/90">
          <div className="flex -space-x-2">
            {[11, 22, 33, 44].map(n => (
              <div key={n} className="w-9 h-9 rounded-full border-2 border-white overflow-hidden">
                <Image
                  src={`https://randomuser.me/api/portraits/women/${n}.jpg`}
                  alt="Cliente satisfeita"
                  width={36}
                  height={36}
                  className="object-cover"
                />
              </div>
            ))}
          </div>
          <div className="text-sm">
            <div className="flex items-center gap-1 mb-0.5">
              {[1, 2, 3, 4, 5].map(i => <Star key={i} className="w-4 h-4 fill-spa-gold text-spa-gold" />)}
            </div>
            <span className="text-white/80">+500 clientes satisfeitas</span>
          </div>
          <div className="h-px sm:h-8 w-8 sm:w-px bg-white/30" />
          <div className="text-sm text-white/80">
            <span className="text-white font-bold text-lg">8+</span> anos de experiência
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <ChevronDown className="w-8 h-8 text-white/60" />
      </div>
    </section>
  )
}
