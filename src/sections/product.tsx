import { useState } from 'react'
import {
  ArrowUpRight,
  Check,
  Droplets,
  Layers,
  Ruler,
  ShieldCheck,
} from 'lucide-react'

import { BrandMat } from '@/components/brandMat'
import { QuoteButton } from '@/components/quoteButton'

import Colors from '@/assets/images/floor-mat-1.webp'
import Cut from '@/assets/images/floor-mat-2.webp'
import Material from '@/assets/images/floor-mat-3.webp'

const applications = [
  {
    id: 'store',
    label: 'Lojas & comércios',
    number: '01',
    title: 'Uma boa impressão começa na entrada.',
    text: 'Da fachada para dentro, sua identidade merece continuar. Receba seus clientes com um tapete com a sua logomarca, pensado para a rotina do seu negócio.',
    tags: ['Lojas de rua', 'Restaurantes', 'Academias', 'Clínicas'],
  },
  {
    id: 'stage',
    label: 'Palcos & artistas',
    number: '02',
    title: 'O palco também veste a sua marca.',
    text: 'Seu nome faz parte do show. Leve sua identidade para apresentações, estúdios e espaços de ensaio com um tapete personalizado para o seu projeto artístico.',
    tags: ['Cantores', 'Bandas', 'Músicos', 'Estúdios'],
  },
  {
    id: 'office',
    label: 'Empresas & espaços',
    number: '03',
    title: 'Cada detalhe comunica quem você é.',
    text: 'Valorize a recepção da sua empresa ou condomínio. Um acabamento que integra a identidade do espaço e ajuda a cuidar da entrada todos os dias.',
    tags: ['Escritórios', 'Condomínios', 'Hotéis', 'Recepções'],
  },
] as const

export const Product = () => {
  const [active, setActive] = useState(0)
  return (
    <>
      <section
        className="product-section section-space page-width"
        id="product"
      >
        <div className="section-heading" data-reveal>
          <div>
            <p className="eyebrow">01 — MATERIALIZAÇÃO DA SUA IDENTIDADE</p>
            <h2>
              Personalizado na aparência.
              <br />
              <span>Profissional em cada detalhe.</span>
            </h2>
          </div>
          <p>
            Mais do que colocar uma marca no chão.
            <br />É dar a ela o acabamento que merece.
          </p>
        </div>
        <div className="material-grid" data-reveal>
          <figure className="material-main">
            <img
              src={Material}
              alt="Detalhe da textura e da base emborrachada de um tapete"
              width="800"
              height="800"
              loading="lazy"
            />
            <figcaption>
              <span>QUALIDADE QUE SE SENTE.</span>
              <span>↗</span>
            </figcaption>
          </figure>
          <div className="material-details">
            <p className="material-intro">
              Tapetes e capachos vulcanizados, vinílicos e emborrachados, com a
              combinação certa de presença e funcionalidade para o seu espaço.
            </p>
            {[
              {
                icon: Ruler,
                title: 'Sua marca, suas medidas',
                text: 'Personalização para a identidade e o espaço do seu projeto.',
              },
              {
                icon: Layers,
                title: 'Acabamento que valoriza',
                text: 'Cuidado nos recortes, nas cores e na composição da sua logomarca.',
              },
              {
                icon: ShieldCheck,
                title: 'Pronto para o dia a dia',
                text: 'Base antiderrapante e materiais para ambientes com circulação de pessoas.',
              },
              {
                icon: Droplets,
                title: 'Praticidade na manutenção',
                text: 'Retenção de sujeira na entrada e facilidade na limpeza de rotina.',
              },
            ].map(({ icon: Icon, title, text }) => (
              <div className="material-feature" key={title}>
                <Icon size={23} strokeWidth={1.4} aria-hidden="true" />
                <div>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </div>
              </div>
            ))}
            <a className="text-link" href="#applications">
              Encontre o seu cenário <ArrowUpRight size={17} />
            </a>
          </div>
        </div>
      </section>
      <section className="applications-section section-space" id="applications">
        <div className="page-width">
          <div className="section-heading" data-reveal>
            <div>
              <p className="eyebrow">02 — UM TAPETE. MUITAS POSSIBILIDADES.</p>
              <h2>
                Onde a sua marca
                <br />
                vai <span>marcar presença?</span>
              </h2>
            </div>
            <p>
              Da porta da sua loja ao seu próximo show.
              <br />O seu espaço é o nosso ponto de partida.
            </p>
          </div>
          <div
            className="application-tabs"
            role="tablist"
            aria-label="Aplicações dos tapetes"
          >
            {applications.map((item, i) => (
              <button
                key={item.id}
                id={`tab-${item.id}`}
                role="tab"
                type="button"
                aria-selected={active === i}
                aria-controls={`panel-${item.id}`}
                onClick={() => setActive(i)}
                onKeyDown={(e) => {
                  if (
                    ['ArrowRight', 'ArrowLeft', 'Home', 'End'].includes(e.key)
                  ) {
                    e.preventDefault()
                    const next =
                      e.key === 'Home'
                        ? 0
                        : e.key === 'End'
                          ? 2
                          : (i + (e.key === 'ArrowRight' ? 1 : 2)) % 3
                    setActive(next)
                    document
                      .getElementById(`tab-${applications[next].id}`)
                      ?.focus()
                  }
                }}
                tabIndex={active === i ? 0 : -1}
              >
                <span>{item.number}</span>
                {item.label}
                <ArrowUpRight size={18} aria-hidden="true" />
              </button>
            ))}
          </div>
          {applications.map((application, index) => (
            <div
              key={application.id}
              hidden={active !== index}
              id={`panel-${application.id}`}
              role="tabpanel"
              aria-labelledby={`tab-${application.id}`}
              className="application-panel"
              tabIndex={0}
            >
              <div className={`application-visual visual-${application.id}`}>
                <span className="visual-overline">
                  SUA IDENTIDADE, EM PRIMEIRO PLANO.
                </span>
                <div key={application.id} className="application-mat">
                  <BrandMat variant={application.id} />
                </div>
                <span className="visual-caption">
                  Ilustração de aplicação · projeto sob consulta
                </span>
              </div>
              <div className="application-copy">
                <span className="application-number">
                  /{application.number}
                </span>
                <h3>{application.title}</h3>
                <p>{application.text}</p>
                <ul className="application-tags">
                  {application.tags.map((tag) => (
                    <li key={tag}>
                      <Check size={13} />
                      {tag}
                    </li>
                  ))}
                </ul>
                <QuoteButton>Vamos criar o seu</QuoteButton>
              </div>
            </div>
          ))}
        </div>
      </section>
      <section
        className="process-section section-space page-width"
        id="process"
      >
        <div className="section-heading" data-reveal>
          <div>
            <p className="eyebrow">03 — DO SEU LOGO AO SEU ESPAÇO</p>
            <h2>
              Seu projeto começa
              <br />
              com <span>uma conversa.</span>
            </h2>
          </div>
          <QuoteButton className="button-outline">
            Começar meu projeto
          </QuoteButton>
        </div>
        <div className="process-grid" data-reveal>
          {[
            {
              title: 'Conte a sua ideia',
              text: 'Envie sua logomarca, as medidas e onde pretende usar o tapete.',
            },
            {
              title: 'Alinhamos os detalhes',
              text: 'Nossa equipe orienta sobre material, cores, orçamento e prazo.',
            },
            {
              title: 'Sua marca ganha forma',
              text: 'Com os detalhes aprovados, seu projeto segue para produção.',
            },
          ].map((step, i) => (
            <article key={step.title}>
              <span className="process-number">
                0{i + 1}
                <ArrowUpRight size={22} />
              </span>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </article>
          ))}
        </div>
        <div className="detail-photo-strip" data-reveal>
          <img
            src={Cut}
            alt="Recorte do material para ajustar o tapete às medidas do projeto"
            width="800"
            height="800"
            loading="lazy"
          />
          <p>
            Feito com técnica.
            <br />
            <strong>Finalizado com cuidado.</strong>
            <span>
              Cada projeto tem uma identidade.
              <br />O nosso trabalho é respeitar a sua.
            </span>
          </p>
          <img
            src={Colors}
            alt="Variedade de cores e materiais disponíveis para personalização de tapetes"
            width="800"
            height="800"
            loading="lazy"
          />
        </div>
      </section>
    </>
  )
}
