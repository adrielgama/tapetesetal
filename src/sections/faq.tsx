import { useState } from 'react'
import { Plus } from 'lucide-react'

import { faqs, WHATSAPP_URL } from '@/lib/site'

export function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)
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
        {faqs.map((faq, index) => {
          const isOpen = openIndex === index
          return (
            <div className="faq-item" key={faq.question} data-open={isOpen}>
              <h3>
                <button
                  className="faq-trigger"
                  type="button"
                  id={`faq-question-${index}`}
                  aria-expanded={isOpen}
                  aria-controls={`faq-answer-${index}`}
                  onClick={() =>
                    setOpenIndex((current) =>
                      current === index ? null : index
                    )
                  }
                >
                  <span className="faq-index" aria-hidden="true">
                    0{index + 1}
                  </span>
                  <span className="faq-question">{faq.question}</span>
                  <Plus size={20} aria-hidden="true" />
                </button>
              </h3>
              <div
                className="faq-answer"
                id={`faq-answer-${index}`}
                role="region"
                aria-labelledby={`faq-question-${index}`}
                aria-hidden={!isOpen}
              >
                <div className="faq-answer-inner">
                  <p>{faq.answer}</p>
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}
