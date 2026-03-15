'use client'
import { useState, useEffect } from 'react'
import Link from 'next/link'
import { Menu, X, Sparkles } from 'lucide-react'
import { cn } from '@/lib/utils'

const navLinks = [
  { href: '/', label: 'Início' },
  { href: '/sobre', label: 'Sobre' },
  { href: '/servicos', label: 'Serviços' },
  { href: '/blog', label: 'Blog' },
  { href: '/agendamento', label: 'Agendamento' },
]

export default function Header() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', handler)
    return () => window.removeEventListener('scroll', handler)
  }, [])

  return (
    <header
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
        scrolled ? 'bg-white shadow-md py-3' : 'bg-transparent py-5'
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 group">
          <Sparkles className="w-6 h-6 text-spa-gold" />
          <div>
            <span className={cn('font-serif text-xl font-bold transition-colors', scrolled ? 'text-spa-dark' : 'text-white')}>
              Bella Vita
            </span>
            <span className={cn('block text-xs tracking-widest uppercase transition-colors', scrolled ? 'text-spa-gold' : 'text-spa-gold-light')}>
              Estética
            </span>
          </div>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map(link => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                'text-sm font-semibold tracking-wide hover:text-spa-gold transition-colors',
                scrolled ? 'text-gray-700' : 'text-white'
              )}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* CTA button */}
        <div className="hidden md:flex items-center gap-3">
          <Link href="/agendamento" className="btn-primary text-sm py-2 px-5">
            Agendar Horário
          </Link>
        </div>

        {/* Mobile menu button */}
        <button
          onClick={() => setOpen(!open)}
          className={cn('md:hidden p-2 rounded-lg transition-colors', scrolled ? 'text-spa-dark' : 'text-white')}
          aria-label="Abrir menu"
        >
          {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden bg-white shadow-xl border-t border-spa-beige">
          <nav className="px-4 py-4 flex flex-col gap-3">
            {navLinks.map(link => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="text-gray-700 font-semibold py-2 px-3 rounded-lg hover:bg-spa-beige hover:text-spa-gold transition-colors"
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/agendamento"
              onClick={() => setOpen(false)}
              className="btn-primary text-sm justify-center mt-2"
            >
              Agendar Horário
            </Link>
          </nav>
        </div>
      )}
    </header>
  )
}
