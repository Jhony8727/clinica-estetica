import type { Metadata, Viewport } from 'next'
import { Toaster } from 'react-hot-toast'
import './globals.css'

export const metadata: Metadata = {
  title: {
    default: 'Bella Vita Estética | Clínica de Estética e Massagem em São Paulo',
    template: '%s | Bella Vita Estética',
  },
  description:
    'Clínica de estética e massagem premium em São Paulo. Massagem relaxante, tratamentos faciais, drenagem linfática, spa e muito mais. Agende online!',
  keywords: ['clínica estética', 'massagem relaxante', 'spa', 'drenagem linfática', 'tratamento facial', 'estética São Paulo'],
  authors: [{ name: 'Bella Vita Estética' }],
  openGraph: {
    type: 'website',
    locale: 'pt_BR',
    url: 'https://bellavita.com.br',
    siteName: 'Bella Vita Estética',
    title: 'Bella Vita Estética | Clínica de Massagem e Estética',
    description: 'Descubra o equilíbrio perfeito entre saúde, beleza e bem-estar. Agende seu horário online.',
    images: [{ url: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=1200&q=80', width: 1200, height: 630 }],
  },
  robots: { index: true, follow: true },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#C4A35A',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body>
        {children}
        <Toaster
          position="top-right"
          toastOptions={{
            duration: 4000,
            style: { background: '#fff', color: '#2D2D2D', fontFamily: 'Lato, sans-serif' },
            success: { iconTheme: { primary: '#C4A35A', secondary: '#fff' } },
          }}
        />
      </body>
    </html>
  )
}
