import { ArrowUpRight } from 'lucide-react'

export const About = () => (
  <section className="about-section section-space" id="about-us">
    <div className="page-width about-grid" data-reveal>
      <div className="heritage-year">
        <p className="eyebrow">DE FEIRA DE SANTANA, COM IDENTIDADE.</p>
        <span>Desde</span>
        <strong>
          1996<span>↗</span>
        </strong>
        <p>
          O tempo passa.
          <br />O cuidado permanece.
        </p>
      </div>
      <div className="about-copy">
        <p className="eyebrow">04 — A NOSSA HISTÓRIA</p>
        <h2>
          Tradição no fazer.
          <br />
          <span>Personalidade no resultado.</span>
        </h2>
        <p>
          A Tapetes & Tal nasceu em 1996 com um propósito que continua o mesmo:
          transformar materiais de qualidade em tapetes que fazem parte da
          identidade de cada cliente.
        </p>
        <p>
          Em Feira de Santana, Bahia, produzimos tapetes de vinil, emborrachados
          e vulcanizados. Unimos experiência de fabricação, atenção ao
          acabamento e um atendimento próximo, de quem entende que cada marca
          tem uma história.
        </p>
        <a href="#contact" className="text-link">
          Converse com quem entende do assunto <ArrowUpRight size={17} />
        </a>
      </div>
    </div>
  </section>
)
