import { MessageCircle } from 'lucide-react'

import { WHATSAPP_URL } from '@/lib/site'

import { QuoteButton } from './quoteButton'

export function MobileActions() {
  return (
    <nav className="mobile-actions" aria-label="Atendimento rápido">
      <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
        <MessageCircle size={20} aria-hidden="true" />
        WhatsApp
      </a>
      <QuoteButton>Orçamento</QuoteButton>
    </nav>
  )
}
