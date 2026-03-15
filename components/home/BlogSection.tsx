import Image from 'next/image'
import Link from 'next/link'
import { Calendar, ArrowRight } from 'lucide-react'
import { formatDateLong } from '@/lib/utils'

const posts = [
  {
    titulo: '5 Benefícios da Massagem Relaxante para o Cotidiano',
    slug: 'beneficios-massagem-relaxante',
    resumo: 'Descubra como a massagem relaxante pode transformar sua qualidade de vida, reduzindo o estresse e melhorando o bem-estar geral.',
    imagem: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=600&q=80',
    categoria: 'Massagens', autor: 'Ana Carolina Silva', data: '2024-03-01',
  },
  {
    titulo: 'Cuidados Essenciais com a Pele no Inverno',
    slug: 'cuidados-pele-inverno',
    resumo: 'O frio resseca a pele e exige cuidados especiais. Veja dicas para manter a pele hidratada e saudável durante o inverno.',
    imagem: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=600&q=80',
    categoria: 'Cuidados com a Pele', autor: 'Juliana Mendes', data: '2024-02-20',
  },
  {
    titulo: 'Como Criar uma Rotina de Autocuidado que Funciona',
    slug: 'rotina-autocuidado',
    resumo: 'Aprenda a incorporar práticas de autocuidado no seu dia a dia para ter mais equilíbrio, saúde e felicidade.',
    imagem: 'https://images.unsplash.com/photo-1531299244174-d247dd4e5a66?w=600&q=80',
    categoria: 'Bem-estar', autor: 'Ana Carolina Silva', data: '2024-03-12',
  },
]

export default function BlogSection() {
  return (
    <section className="py-20 bg-spa-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-14">
          <p className="section-subtitle">Blog & Dicas</p>
          <h2 className="section-title">Conteúdo sobre Bem-estar e Beleza</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {posts.map(post => (
            <article key={post.slug} className="bg-white rounded-2xl overflow-hidden shadow-sm card-hover group">
              <div className="relative h-52 overflow-hidden">
                <Image
                  src={post.imagem}
                  alt={post.titulo}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
                <div className="absolute top-3 left-3">
                  <span className="bg-spa-gold text-white text-xs font-bold px-3 py-1 rounded-full">
                    {post.categoria}
                  </span>
                </div>
              </div>
              <div className="p-6">
                <div className="flex items-center gap-2 text-xs text-gray-400 mb-3">
                  <Calendar className="w-3 h-3" />
                  {formatDateLong(post.data)} · {post.autor}
                </div>
                <h3 className="font-serif text-lg font-bold text-spa-dark mb-2 leading-snug group-hover:text-spa-gold transition-colors">
                  {post.titulo}
                </h3>
                <p className="text-gray-500 text-sm leading-relaxed mb-4 line-clamp-2">{post.resumo}</p>
                <Link
                  href={`/blog/${post.slug}`}
                  className="text-spa-gold font-semibold text-sm flex items-center gap-1 hover:gap-2 transition-all"
                >
                  Ler mais <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </article>
          ))}
        </div>

        <div className="text-center mt-10">
          <Link href="/blog" className="btn-secondary inline-flex items-center gap-2">
            Ver Todos os Posts <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  )
}
