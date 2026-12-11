import BB from '@/assets/brands/bb.webp'
import Incardio from '@/assets/brands/incardio.webp'
import Sicoob from '@/assets/brands/sicoob.webp'
import SmartFit from '@/assets/brands/smartfit.webp'
import Subway from '@/assets/brands/subway.webp'
import Unimed from '@/assets/brands/unimed.webp'

export const Clients = () => (
  <section
    className="clients-section page-width"
    id="clients"
    aria-label="Marcas atendidas"
  >
    <p>
      QUEM CUIDA DA PRÓPRIA MARCA
      <br />
      <strong>TAMBÉM CONFIA NA NOSSA.</strong>
    </p>
    <div className="client-logos">
      {[
        { src: BB, alt: 'Banco do Brasil' },
        { src: Sicoob, alt: 'Sicoob' },
        { src: SmartFit, alt: 'Smart Fit' },
        { src: Subway, alt: 'Subway' },
        { src: Unimed, alt: 'Unimed' },
        { src: Incardio, alt: 'Incardio' },
      ].map((brand) => (
        <img
          key={brand.alt}
          {...brand}
          width="128"
          height="70"
          loading="lazy"
        />
      ))}
    </div>
  </section>
)
