import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import WhatsAppButton from '@/components/layout/WhatsAppButton'
import { CheckCircle2, Award, Heart, Users } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Sobre Nós',
  description: 'Conheça a história da Bella Vita Estética, nossa equipe especializada e filosofia de cuidado integral.',
}

const equipe = [
  {
    nome: 'Ana Carolina Silva', cargo: 'Fundadora & Massoterapeuta',
    foto: 'https://randomuser.me/api/portraits/women/44.jpg',
    bio: 'Formada em Fisioterapia com especialização em Massoterapia. 8 anos de experiência em técnicas orientais e ocidentais. Apaixonada por proporcionar bem-estar.',
    especialidades: ['Massagem Relaxante', 'Massagem Terapêutica', 'Hot Stones', 'Bambuterapia'],
  },
  {
    nome: 'Juliana Mendes', cargo: 'Esteticista Facial',
    foto: 'https://randomuser.me/api/portraits/women/68.jpg',
    bio: 'Esteticista com pós-graduação em Cosmetologia. Expert em tratamentos faciais, protocolos anti-aging e limpeza de pele profissional.',
    especialidades: ['Tratamento Facial', 'Limpeza de Pele', 'Microagulhamento', 'Peeling Químico'],
  },
  {
    nome: 'Fernanda Costa', cargo: 'Especialista Corporal',
    foto: 'https://randomuser.me/api/portraits/women/55.jpg',
    bio: 'Especialista em drenagem linfática manual pelo método Vodder. Certificada em técnicas de slimming, modelagem corporal e estética avançada.',
    especialidades: ['Drenagem Linfática', 'Modelagem Corporal', 'Tratamento de Celulite', 'Esfoliação Corporal'],
  },
]

const stats = [
  { icon: Users, value: '500+', label: 'Clientes Atendidas' },
  { icon: Award, value: '8+', label: 'Anos de Experiência' },
  { icon: Heart, value: '98%', label: 'Satisfação' },
  { icon: CheckCircle2, value: '6', label: 'Especialistas' },
]

export default function SobrePage() {
  return (
    <>
      <Header />
      <main>
        {/* Hero */}
        <section className="relative pt-32 pb-20 bg-gradient-to-br from-spa-beige to-spa-cream overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 text-center">
            <p className="section-subtitle">Nossa História</p>
            <h1 className="section-title text-5xl mb-6">Sobre a Bella Vita</h1>
            <p className="text-gray-500 text-xl max-w-3xl mx-auto leading-relaxed">
              Há mais de 8 anos, combinamos expertise técnica com um atendimento humano e personalizado
              para proporcionar experiências transformadoras de beleza e bem-estar.
            </p>
          </div>
        </section>

        {/* Story */}
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <div>
                <p className="section-subtitle">Nossa Missão</p>
                <h2 className="section-title">Uma Clínica com Alma</h2>
                <div className="space-y-4 text-gray-500 leading-relaxed">
                  <p>
                    A Bella Vita Estética nasceu em 2016 da visão de Ana Carolina Silva: criar um espaço onde
                    cada cliente se sentisse verdadeiramente acolhida e saísse renovada, tanto por fora quanto
                    por dentro.
                  </p>
                  <p>
                    Com uma abordagem holística, unimos as melhores técnicas estéticas ao poder dos ingredientes
                    naturais e à atenção individualizada. Aqui, cada sessão é um ritual de cuidado personalizado.
                  </p>
                  <p>
                    Nossa filosofia é simples: beleza genuína vem do equilíbrio. Por isso, tratamos não apenas
                    a pele ou o corpo, mas o ser humano em sua totalidade — sua saúde, seu humor, seu bem-estar.
                  </p>
                </div>
              </div>
              <div className="relative h-96 rounded-3xl overflow-hidden shadow-2xl">
                <Image
                  src="https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=800&q=85"
                  alt="Ambiente da Bella Vita"
                  fill className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Stats */}
        <section className="py-16 bg-spa-gold">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
              {stats.map(({ icon: Icon, value, label }) => (
                <div key={label} className="text-white">
                  <Icon className="w-8 h-8 mx-auto mb-3 opacity-80" />
                  <p className="text-4xl font-serif font-bold mb-1">{value}</p>
                  <p className="text-white/80 text-sm">{label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Team */}
        <section className="py-20 bg-spa-cream">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="text-center mb-14">
              <p className="section-subtitle">Nossa Equipe</p>
              <h2 className="section-title">Profissionais Apaixonadas pelo que Fazem</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {equipe.map(p => (
                <div key={p.nome} className="bg-white rounded-3xl overflow-hidden shadow-md card-hover text-center">
                  <div className="relative h-72">
                    <Image src={p.foto} alt={p.nome} fill className="object-cover" sizes="(max-width: 768px) 100vw, 33vw" />
                  </div>
                  <div className="p-6">
                    <h3 className="font-serif text-xl font-bold text-spa-dark mb-1">{p.nome}</h3>
                    <p className="text-spa-gold text-sm font-semibold mb-3">{p.cargo}</p>
                    <p className="text-gray-500 text-sm leading-relaxed mb-4">{p.bio}</p>
                    <div className="flex flex-wrap gap-2 justify-center">
                      {p.especialidades.map(e => (
                        <span key={e} className="bg-spa-beige text-spa-dark text-xs px-3 py-1 rounded-full font-medium">{e}</span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Values */}
        <section className="py-20 bg-white">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 text-center">
            <p className="section-subtitle">Nossos Valores</p>
            <h2 className="section-title">O que nos Guia</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
              {[
                { titulo: 'Excelência', texto: 'Buscamos sempre o mais alto nível em técnica, atendimento e resultados. Investimos continuamente em capacitação.' },
                { titulo: 'Humanidade', texto: 'Cada cliente é tratada com carinho e atenção individual. Aqui, você não é um número – você é única.' },
                { titulo: 'Bem-estar', texto: 'Acreditamos que beleza e saúde caminham juntas. Nosso objetivo é o equilíbrio integral da pessoa.' },
              ].map(v => (
                <div key={v.titulo} className="p-8 bg-spa-cream rounded-3xl border border-spa-beige">
                  <h3 className="font-serif text-xl font-bold text-spa-gold mb-3">{v.titulo}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed">{v.texto}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-16 bg-spa-beige text-center">
          <div className="max-w-2xl mx-auto px-4 sm:px-6">
            <h2 className="font-serif text-3xl font-bold text-spa-dark mb-4">Venha nos Conhecer</h2>
            <p className="text-gray-500 mb-8">Agende sua visita e experimente o cuidado Bella Vita.</p>
            <Link href="/agendamento" className="btn-primary text-base px-10 py-4">Agendar Agora</Link>
          </div>
        </section>
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  )
}
