import { MessageCircle } from 'lucide-react'

import { WHATSAPP_URL } from '@/lib/site'

export default function WhatsAppButton() {
  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      className="whatsapp-float"
      aria-label="Conversar com a Tapetes & Tal pelo WhatsApp"
    >
      <MessageCircle size={25} strokeWidth={1.6} />
      <span>Vamos conversar?</span>
    </a>
  )
}
