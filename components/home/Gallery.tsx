import Image from 'next/image'

const fotos = [
  { src: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=600&q=80', alt: 'Massagem relaxante', cols: 'col-span-1 row-span-2' },
  { src: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=400&q=80', alt: 'Tratamento facial', cols: 'col-span-1' },
  { src: 'https://images.unsplash.com/photo-1531299244174-d247dd4e5a66?w=400&q=80', alt: 'Aromaterapia', cols: 'col-span-1' },
  { src: 'https://images.unsplash.com/photo-1552693673-1bf958298898?w=600&q=80', alt: 'Massagem com pedras quentes', cols: 'col-span-1 row-span-2' },
  { src: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=400&q=80', alt: 'Cuidados com a pele', cols: 'col-span-1' },
  { src: 'https://images.unsplash.com/photo-1519823551278-64ac92734fb1?w=400&q=80', alt: 'Ambiente spa', cols: 'col-span-1' },
]

export default function Gallery() {
  return (
    <section className="py-20 bg-spa-beige">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-12">
          <p className="section-subtitle">Galeria</p>
          <h2 className="section-title">Nosso Espaço e Tratamentos</h2>
          <p className="text-gray-500 max-w-xl mx-auto">
            Conheça nosso ambiente acolhedor e os tratamentos que transformam clientes em apaixonadas.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 h-[500px] md:h-[600px]">
          {fotos.map(({ src, alt, cols }) => (
            <div key={src} className={`${cols} relative overflow-hidden rounded-2xl group cursor-pointer`}>
              <Image
                src={src}
                alt={alt}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-110"
                sizes="(max-width: 768px) 50vw, 33vw"
              />
              <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
                <span className="text-white text-sm font-semibold">{alt}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
