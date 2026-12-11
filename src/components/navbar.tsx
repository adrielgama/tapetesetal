import { useState } from 'react'
import { ArrowUpRight, Menu, X } from 'lucide-react'

import Logo from '@/assets/logo.svg'

import { QuoteButton } from './quoteButton'

const links = [
  { label: 'O produto', href: '#product' },
  { label: 'Aplicações', href: '#applications' },
  { label: 'Nossa história', href: '#about-us' },
  { label: 'Dúvidas', href: '#faq' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  return (
    <header className="site-header">
      <div className="header-inner page-width">
        <a
          href="#home"
          aria-label="Tapetes & Tal — início"
          className="brand-logo"
        >
          <img src={Logo} alt="Tapetes & Tal" width="220" height="63" />
        </a>
        <nav className="desktop-nav" aria-label="Navegação principal">
          {links.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
        </nav>
        <QuoteButton className="header-quote">
          Vamos criar seu tapete
        </QuoteButton>
        <button
          className="menu-toggle"
          type="button"
          onClick={() => setOpen(!open)}
          aria-label={open ? 'Fechar menu' : 'Abrir menu'}
          aria-expanded={open}
          aria-controls="mobile-menu"
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>
      {open && (
        <nav
          id="mobile-menu"
          className="mobile-nav"
          aria-label="Navegação móvel"
        >
          {links.map((link) => (
            <a key={link.href} href={link.href} onClick={() => setOpen(false)}>
              {link.label}
              <ArrowUpRight size={18} />
            </a>
          ))}
          <QuoteButton onClick={() => setOpen(false)} />
        </nav>
      )}
    </header>
  )
}
