import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import WhatsAppButton from '@/components/layout/WhatsAppButton'
import Hero from '@/components/home/Hero'
import ServicesSection from '@/components/home/ServicesSection'
import AboutSection from '@/components/home/AboutSection'
import Benefits from '@/components/home/Benefits'
import Testimonials from '@/components/home/Testimonials'
import Gallery from '@/components/home/Gallery'
import BlogSection from '@/components/home/BlogSection'
import CtaSection from '@/components/home/CtaSection'

export default function HomePage() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <ServicesSection />
        <AboutSection />
        <Benefits />
        <Testimonials />
        <Gallery />
        <BlogSection />
        {/* Map section */}
        <section className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="text-center mb-10">
              <p className="section-subtitle">Localização</p>
              <h2 className="section-title">Como Chegar</h2>
              <p className="text-gray-500">Rua das Flores, 123 – Jardim Europa, São Paulo/SP</p>
            </div>
            <div className="rounded-3xl overflow-hidden shadow-xl h-80">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3657.1987097932!2d-46.65440!3d-23.56150!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94ce59c8da0aa315%3A0xd59f9431f2c9776a!2sAv.+Paulista%2C+S%C3%A3o+Paulo!5e0!3m2!1spt-BR!2sbr!4v1700000000000!5m2!1spt-BR!2sbr"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Localização Bella Vita Estética"
              />
            </div>
          </div>
        </section>
        <CtaSection />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  )
}
