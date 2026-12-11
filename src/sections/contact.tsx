import { useState } from 'react'
import { ArrowUpRight, MapPin, MessageCircle } from 'lucide-react'

import { WHATSAPP_URL } from '@/lib/site'

import { QuoteButton } from '@/components/quoteButton'

export default function Contact() {
  const [showMap, setShowMap] = useState(false)
  return (
    <section className="contact-section" id="contact">
      <div className="page-width contact-inner">
        <div data-reveal>
          <p className="eyebrow">A PRÓXIMA MARCA PODE SER A SUA.</p>
          <h2>
            Vamos dar o<br />
            <span>primeiro passo?</span>
            <ArrowUpRight
              className="contact-arrow"
              strokeWidth={1}
              aria-hidden="true"
            />
          </h2>
          <p>Conte a sua ideia. A gente cuida de transformar em tapete.</p>
          <div className="contact-actions">
            <QuoteButton>Simular meu orçamento</QuoteButton>
            <a
              href={WHATSAPP_URL}
              className="text-link"
              target="_blank"
              rel="noopener noreferrer"
            >
              <MessageCircle size={18} /> Conversar pelo WhatsApp
            </a>
          </div>
        </div>
        <div className="contact-address">
          <MapPin size={24} strokeWidth={1.4} />
          <p>
            FEITO NA BAHIA.
            <br />
            <strong>FEITO PARA A SUA MARCA.</strong>
          </p>
          <address>
            Rua Barra Avenida, 870 · Mangabeira
            <br />
            Feira de Santana — Bahia
            <br />
            CEP 44056-536
          </address>
          <button
            type="button"
            className="text-link"
            onClick={() => setShowMap(!showMap)}
            aria-expanded={showMap}
            aria-controls="contact-map"
          >
            {showMap ? 'Fechar mapa' : 'Veja onde estamos'}
            <ArrowUpRight size={15} />
          </button>
        </div>
      </div>
      {showMap && (
        <div className="page-width map-container" id="contact-map">
          <iframe
            src="https://www.google.com/maps?q=Tapetes+%26+Tal+Feira+de+Santana&output=embed"
            title="Localização da Tapetes & Tal em Feira de Santana"
            height="320"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </div>
      )}
    </section>
  )
}
