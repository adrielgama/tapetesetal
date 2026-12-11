import { useEffect, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { ArrowLeft, Mail, Monitor, Smartphone } from 'lucide-react'

import { renderQuoteEmail } from './emails/quote'
import type { FormData } from './helpers/schema'

import './emailPreview.css'

const examples: Record<string, FormData> = {
  store: {
    name: 'Marina Costa',
    email: 'marina@example.com',
    phone: '75999990000',
    height: '60',
    width: '200',
    message:
      'Olá! Gostaria de um tapete personalizado para a entrada da minha loja.\n\nA ideia é usar nossa logomarca em laranja sobre uma base cinza. O local tem bastante circulação de pessoas. Vocês podem me orientar sobre o material e o prazo de produção?',
  },
  stage: {
    name: 'Rafael Almeida',
    email: 'rafael@example.com',
    phone: '11999990000',
    height: '150',
    width: '200',
    message:
      'Sou músico e quero um tapete com o nome da minha banda para as apresentações.\n\nPensei em uma base escura com a marca em destaque. Preciso confirmar as opções de personalização e de entrega antes do nosso próximo show.',
  },
  empty: {
    name: 'João Santos',
    email: 'joao@example.com',
    phone: '75999990000',
    height: '50',
    width: '100',
    message: '',
  },
}

export function EmailPreview() {
  const [example, setExample] = useState('store')
  const [mobile, setMobile] = useState(false)
  const [frameHeight, setFrameHeight] = useState(1500)
  const observerRef = useRef<ResizeObserver | null>(null)
  useEffect(() => () => observerRef.current?.disconnect(), [])
  const email = renderQuoteEmail(examples[example], 'EXEMPLO')
  return (
    <div className="preview-page">
      <header className="preview-header">
        <a href="/" aria-label="Voltar ao site">
          <ArrowLeft size={18} /> Voltar ao site
        </a>
        <span>
          TAPETES <b>&</b> TAL
        </span>
        <span className="preview-status">PRÉVIA DO E-MAIL</span>
      </header>
      <main className="preview-main">
        <div className="preview-intro">
          <p className="preview-eyebrow">DO SITE PARA A SUA CAIXA DE ENTRADA</p>
          <h1>
            Um novo projeto.
            <br />
            <span>Uma apresentação à altura.</span>
          </h1>
          <p>
            Este é o mesmo template usado no envio. Os dados abaixo são
            fictícios e esta página não dispara e-mails.
          </p>
        </div>
        <div className="preview-toolbar">
          <label>
            Exemplo
            <select
              value={example}
              onChange={(e) => setExample(e.target.value)}
            >
              <option value="store">Loja & comércio</option>
              <option value="stage">Músico & palco</option>
              <option value="empty">Sem mensagem</option>
            </select>
          </label>
          <div
            className="preview-device"
            role="group"
            aria-label="Largura da prévia"
          >
            <button
              type="button"
              aria-pressed={!mobile}
              onClick={() => setMobile(false)}
            >
              <Monitor size={16} /> Desktop
            </button>
            <button
              type="button"
              aria-pressed={mobile}
              onClick={() => setMobile(true)}
            >
              <Smartphone size={16} /> Celular
            </button>
          </div>
        </div>
        <div className={`mail-shell ${mobile ? 'mail-mobile' : ''}`}>
          <div className="mail-envelope">
            <div className="mail-icon">
              <Mail size={21} />
            </div>
            <div>
              <strong>{email.subject}</strong>
              <p>
                Para: <span>adrielgama@gmail.com</span>
              </p>
              <p>
                Responder para: <span>{examples[example].email}</span>
              </p>
            </div>
          </div>
          <iframe
            title="Prévia do e-mail de orçamento"
            srcDoc={email.html}
            sandbox="allow-same-origin"
            style={{ height: frameHeight }}
            onLoad={({ currentTarget }) => {
              observerRef.current?.disconnect()
              const body = currentTarget.contentDocument?.body
              if (!body) return
              const updateHeight = () =>
                setFrameHeight(
                  Math.ceil(body.getBoundingClientRect().height) + 1
                )
              observerRef.current = new ResizeObserver(updateHeight)
              observerRef.current.observe(body)
              updateHeight()
            }}
            referrerPolicy="no-referrer"
          />
        </div>
        <p className="preview-note">
          A aparência pode variar entre Gmail, Outlook e outros aplicativos. O
          e-mail usa tabelas, estilos inline e uma versão em texto para
          compatibilidade.
        </p>
      </main>
    </div>
  )
}

createRoot(document.getElementById('email-preview-root')!).render(
  <EmailPreview />
)
