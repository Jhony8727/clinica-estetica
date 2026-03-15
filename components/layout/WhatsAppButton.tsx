'use client'
import { MessageCircle } from 'lucide-react'

export default function WhatsAppButton() {
  const number = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '5511999999999'
  const message = encodeURIComponent('Olá! Gostaria de agendar um horário na Bella Vita Estética. 😊')
  const url = `https://wa.me/${number}?text=${message}`

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Conversar no WhatsApp"
      className="fixed bottom-6 right-6 z-50 flex items-center gap-2 bg-green-500 hover:bg-green-600 text-white
        rounded-full shadow-lg hover:shadow-xl transition-all duration-300 px-4 py-3 group"
    >
      <MessageCircle className="w-6 h-6 shrink-0" />
      <span className="text-sm font-semibold max-w-0 overflow-hidden group-hover:max-w-xs transition-all duration-300 whitespace-nowrap">
        Fale conosco
      </span>
    </a>
  )
}
