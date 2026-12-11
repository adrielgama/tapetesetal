import { ArrowDown, ArrowUpRight } from 'lucide-react'

import { BrandMat } from '@/components/brandMat'
import { QuoteButton } from '@/components/quoteButton'

export const Showcase = () => (
  <section className="hero page-width" id="home" aria-labelledby="hero-title">
    <div className="hero-copy">
      <p className="eyebrow">
        <span className="status-dot" /> PERSONALIDADE EM CADA FIBRA. DESDE 1996.
      </p>
      <h1 id="hero-title">
        Sua marca.
        <br />
        Presente desde
        <br />o{' '}
        <span className="highlight-word">
          primeiro passo
          <svg
            viewBox="0 0 520 16"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path d="M3 11 Q240 -3 515 9" />
          </svg>
        </span>
        .
      </h1>
      <p className="hero-description">
        Tapetes vulcanizados personalizados para negócios que recebem bem e
        artistas que marcam presença.
      </p>
      <div className="hero-actions">
        <QuoteButton>Quero um tapete com a minha marca</QuoteButton>
        <a className="text-link" href="#applications">
          Explore as possibilidades <ArrowDown size={16} aria-hidden="true" />
        </a>
      </div>
      <div className="hero-footnote">
        <span>Feito sob medida.</span>
        <span>Feito para durar.</span>
        <span>Feito para você.</span>
      </div>
    </div>
    <div className="hero-studio">
      <div className="studio-top">
        <span>ESTÚDIO TAPETES & TAL</span>
        <span>01 / PERSONALIZADO</span>
      </div>
      <div className="mat-scene">
        <div className="measurement measure-top">
          <span>NA MEDIDA DA SUA IDEIA</span>
        </div>
        <BrandMat />
        <div className="studio-seal">
          <ArrowUpRight size={26} strokeWidth={1.3} />
          <span>
            SUA IDENTIDADE.
            <br />
            NOSSO CUIDADO.
          </span>
        </div>
      </div>
      <div className="studio-bottom">
        <span>
          <i /> SUA MARCA GANHA ESPAÇO.
        </span>
        <span>Ilustração de personalização</span>
      </div>
    </div>
  </section>
)
