import { ArrowUpRight } from 'lucide-react'

import { WHATSAPP_URL } from '@/lib/site'

import Logo from '@/assets/logo.svg'

export const Footer = () => (
  <footer className="site-footer">
    <div className="page-width">
      <div className="footer-main">
        <div>
          <a href="#home" aria-label="Voltar ao início">
            <img
              src={Logo}
              width="220"
              height="63"
              alt="Tapetes & Tal"
              loading="lazy"
            />
          </a>
          <p>
            Sua identidade em cada detalhe.
            <br />
            Desde o primeiro passo.
          </p>
        </div>
        <div>
          <h2>Explore</h2>
          <a href="#product">Nossos tapetes</a>
          <a href="#applications">Aplicações</a>
          <a href="#about-us">Nossa história</a>
          <a href="#faq">Dúvidas frequentes</a>
        </div>
        <div>
          <h2>Vamos conversar</h2>
          <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
            (75) 9 9118-1035 <ArrowUpRight size={14} />
          </a>
          <a href="mailto:contato.tapetesetal@gmail.com">
            contato.tapetesetal@gmail.com
          </a>
          <a
            href="https://www.instagram.com/tapetesetal.contato/"
            target="_blank"
            rel="noopener noreferrer"
          >
            Siga no Instagram <ArrowUpRight size={14} />
          </a>
          <button
            type="button"
            className="footer-privacy"
            onClick={() => window.dispatchEvent(new Event('open-privacy'))}
          >
            Privacidade e cookies
          </button>
        </div>
      </div>
      <div className="footer-bottom">
        <p>
          © {new Date().getFullYear()} Tapetes & Tal · CNPJ 43.627.021/0001-44
        </p>
        <p>Todos os direitos reservados.</p>
        <a
          href="https://adrielgama.dev"
          target="_blank"
          rel="noopener noreferrer"
        >
          Desenvolvido por Adriel Gama ↗
        </a>
      </div>
    </div>
  </footer>
)
