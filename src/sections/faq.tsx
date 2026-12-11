import { Plus } from 'lucide-react'

import { faqs, WHATSAPP_URL } from '@/lib/site'

export function Faq() {
  return (
    <section className="faq-section section-space page-width" id="faq">
      <div className="faq-heading" data-reveal>
        <p className="eyebrow">05 — ANTES DO PRIMEIRO PASSO</p>
        <h2>
          Vamos tirar
          <br />
          <span>suas dúvidas.</span>
        </h2>
        <p>
          Seu projeto é único.
          <br />
          Se precisar, a gente conversa.
        </p>
        <a
          className="text-link"
          href={WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
        >
          Falar com a equipe ↗
        </a>
      </div>
      <div className="faq-list" data-reveal>
        {faqs.map((faq, index) => (
          <details key={faq.question}>
            <summary>
              <span className="faq-index">0{index + 1}</span>
              <h3>{faq.question}</h3>
              <Plus size={20} aria-hidden="true" />
            </summary>
            <p>{faq.answer}</p>
          </details>
        ))}
      </div>
    </section>
  )
}
