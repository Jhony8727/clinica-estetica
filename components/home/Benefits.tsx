import { Heart, Shield, Star, Leaf, Clock, Award } from 'lucide-react'

const benefits = [
  {
    icon: Heart,
    title: 'Bem-estar Integral',
    desc: 'Cuidamos de você de forma holística, unindo saúde física e equilíbrio emocional em cada sessão.',
  },
  {
    icon: Shield,
    title: 'Profissionais Certificadas',
    desc: 'Nossa equipe possui certificação técnica e especialização em tratamentos estéticos modernos.',
  },
  {
    icon: Star,
    title: 'Produtos Premium',
    desc: 'Utilizamos marcas cosméticas de alta performance, com fórmulas testadas e aprovadas dermatologicamente.',
  },
  {
    icon: Leaf,
    title: 'Ingredientes Naturais',
    desc: 'A maioria dos produtos contém extratos naturais e óleos essenciais orgânicos, respeitando sua pele.',
  },
  {
    icon: Clock,
    title: 'Horários Flexíveis',
    desc: 'Atendimento de segunda a sábado, com opções de horários matutinos e vespertinos para o seu conforto.',
  },
  {
    icon: Award,
    title: 'Resultados Comprovados',
    desc: 'Mais de 500 clientes satisfeitas que relatam melhoras significativas após os tratamentos.',
  },
]

export default function Benefits() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-14">
          <p className="section-subtitle">Por Que Nos Escolher</p>
          <h2 className="section-title">Diferenciais que Fazem a Diferença</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {benefits.map(({ icon: Icon, title, desc }) => (
            <div
              key={title}
              className="flex gap-5 p-6 rounded-2xl bg-spa-cream hover:bg-spa-beige transition-colors group"
            >
              <div className="w-12 h-12 rounded-xl bg-spa-gold/10 flex items-center justify-center shrink-0
                group-hover:bg-spa-gold group-hover:text-white transition-all">
                <Icon className="w-6 h-6 text-spa-gold group-hover:text-white transition-colors" />
              </div>
              <div>
                <h3 className="font-serif text-lg font-bold text-spa-dark mb-2">{title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
