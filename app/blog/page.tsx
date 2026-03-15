import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import WhatsAppButton from '@/components/layout/WhatsAppButton'
import { Calendar, Tag, ArrowRight } from 'lucide-react'
import { formatDateLong } from '@/lib/utils'

export const metadata: Metadata = {
  title: 'Blog',
  description: 'Dicas de beleza, bem-estar, autocuidado e novidades sobre tratamentos estéticos no blog da Bella Vita.',
}

const posts = [
  {
    titulo: '5 Benefícios da Massagem Relaxante para o Cotidiano',
    slug: 'beneficios-massagem-relaxante',
    resumo: 'Descubra como a massagem relaxante pode transformar sua qualidade de vida, reduzindo o estresse e melhorando o bem-estar geral. Estudos comprovam os benefícios físicos e emocionais.',
    imagem: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=600&q=80',
    categoria: 'Massagens', autor: 'Ana Carolina Silva', data: '2024-03-01',
    tags: ['massagem', 'relaxamento', 'bem-estar'],
  },
  {
    titulo: 'Cuidados Essenciais com a Pele no Inverno',
    slug: 'cuidados-pele-inverno',
    resumo: 'O frio resseca a pele e exige cuidados especiais. Veja as principais dicas de hidratação e proteção para manter a pele saudável e radiante durante os meses mais frios.',
    imagem: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=600&q=80',
    categoria: 'Cuidados com a Pele', autor: 'Juliana Mendes', data: '2024-02-20',
    tags: ['pele', 'inverno', 'hidratação'],
  },
  {
    titulo: 'Drenagem Linfática: Mitos e Verdades',
    slug: 'drenagem-linfatica-mitos-verdades',
    resumo: 'Existem muitas dúvidas sobre a drenagem linfática. Separamos os principais mitos e verdades para você entender como funciona e seus reais benefícios para saúde.',
    imagem: 'https://images.unsplash.com/photo-1519823551278-64ac92734fb1?w=600&q=80',
    categoria: 'Tratamentos Corporais', autor: 'Fernanda Costa', data: '2024-01-15',
    tags: ['drenagem', 'celulite', 'linfática'],
  },
  {
    titulo: 'Como Criar uma Rotina de Autocuidado que Funciona',
    slug: 'rotina-autocuidado',
    resumo: 'Aprenda a incorporar práticas de autocuidado no seu dia a dia de forma simples e sustentável. Pequenos hábitos que fazem grande diferença para sua saúde e felicidade.',
    imagem: 'https://images.unsplash.com/photo-1531299244174-d247dd4e5a66?w=600&q=80',
    categoria: 'Bem-estar', autor: 'Ana Carolina Silva', data: '2024-03-12',
    tags: ['autocuidado', 'rotina', 'bem-estar'],
  },
  {
    titulo: 'Aromaterapia: Como os Óleos Essenciais Influenciam seu Humor',
    slug: 'aromaterapia-oleos-essenciais',
    resumo: 'A aromaterapia é uma prática milenar que utiliza óleos essenciais para promover saúde física e emocional. Saiba como cada aroma pode transformar seu estado de espírito.',
    imagem: 'https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?w=600&q=80',
    categoria: 'Bem-estar', autor: 'Ana Carolina Silva', data: '2024-02-05',
    tags: ['aromaterapia', 'óleos essenciais', 'relaxamento'],
  },
  {
    titulo: 'Alimentação e Beleza: O que Comer para ter Pele Bonita',
    slug: 'alimentacao-beleza-pele',
    resumo: 'A beleza começa de dentro para fora. Descubra quais alimentos são aliados da pele saudável e luminosa, e quais hábitos alimentares prejudicam sua aparência.',
    imagem: 'https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=600&q=80',
    categoria: 'Nutrição & Beleza', autor: 'Juliana Mendes', data: '2024-01-28',
    tags: ['alimentação', 'pele', 'saúde'],
  },
]

const categorias = Array.from(new Set(posts.map(p => p.categoria)))

export default function BlogPage() {
  const [featured, ...rest] = posts

  return (
    <>
      <Header />
      <main className="pt-24 pb-20">
        {/* Hero */}
        <section className="bg-gradient-to-br from-spa-beige to-spa-cream pt-10 pb-16 text-center">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <p className="section-subtitle">Blog & Dicas</p>
            <h1 className="section-title text-5xl mb-4">Beleza e Bem-estar</h1>
            <p className="text-gray-500 text-xl max-w-xl mx-auto">
              Dicas, novidades e conteúdo exclusivo para o seu cuidado diário.
            </p>
          </div>
        </section>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
          {/* Featured post */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-14 bg-white rounded-3xl overflow-hidden shadow-lg">
            <div className="relative h-72 lg:h-auto">
              <Image src={featured.imagem} alt={featured.titulo} fill className="object-cover" sizes="(max-width: 1024px) 100vw, 50vw" />
            </div>
            <div className="p-8 flex flex-col justify-center">
              <span className="bg-spa-gold text-white text-xs font-bold px-3 py-1 rounded-full inline-block w-fit mb-4">
                ⭐ Destaque
              </span>
              <div className="flex items-center gap-2 text-xs text-gray-400 mb-3">
                <Calendar className="w-3 h-3" /> {formatDateLong(featured.data)} · {featured.autor}
              </div>
              <h2 className="font-serif text-2xl font-bold text-spa-dark mb-3">{featured.titulo}</h2>
              <p className="text-gray-500 leading-relaxed mb-6">{featured.resumo}</p>
              <Link href={`/blog/${featured.slug}`} className="btn-primary w-fit">
                Ler artigo completo <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* Categories filter */}
          <div className="flex flex-wrap gap-3 mb-10">
            <span className="bg-spa-gold text-white text-sm font-semibold px-4 py-2 rounded-full cursor-pointer">Todos</span>
            {categorias.map(c => (
              <span key={c} className="bg-spa-cream text-gray-600 text-sm font-medium px-4 py-2 rounded-full cursor-pointer hover:bg-spa-beige transition-colors">{c}</span>
            ))}
          </div>

          {/* Posts grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {rest.map(post => (
              <article key={post.slug} className="bg-white rounded-2xl overflow-hidden shadow-sm card-hover group">
                <div className="relative h-48 overflow-hidden">
                  <Image
                    src={post.imagem} alt={post.titulo} fill
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                  <div className="absolute top-3 left-3">
                    <span className="bg-spa-gold text-white text-xs font-bold px-3 py-1 rounded-full">{post.categoria}</span>
                  </div>
                </div>
                <div className="p-5">
                  <div className="flex items-center gap-2 text-xs text-gray-400 mb-2">
                    <Calendar className="w-3 h-3" /> {formatDateLong(post.data)}
                  </div>
                  <h3 className="font-serif text-base font-bold text-spa-dark mb-2 leading-snug group-hover:text-spa-gold transition-colors line-clamp-2">
                    {post.titulo}
                  </h3>
                  <p className="text-gray-500 text-sm leading-relaxed mb-4 line-clamp-2">{post.resumo}</p>
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {post.tags.slice(0, 2).map(t => (
                      <span key={t} className="flex items-center gap-1 text-xs text-spa-gold bg-spa-gold/10 px-2 py-0.5 rounded-full">
                        <Tag className="w-3 h-3" />{t}
                      </span>
                    ))}
                  </div>
                  <Link href={`/blog/${post.slug}`} className="text-spa-gold font-semibold text-sm flex items-center gap-1 hover:gap-2 transition-all">
                    Ler mais <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  )
}
