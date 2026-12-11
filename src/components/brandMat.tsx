export function BrandMat({
  variant = 'brand',
}: {
  variant?: 'brand' | 'store' | 'stage' | 'office'
}) {
  const labels = {
    brand: ['sua', 'marca.'],
    store: ['SEU', 'NEGÓCIO'],
    stage: ['SEU NOME', 'NO PALCO'],
    office: ['SUA', 'EMPRESA'],
  }
  return (
    <div
      className={`brand-mat mat-${variant}`}
      role="img"
      aria-label="Ilustração de um tapete personalizado com sua marca"
    >
      <div className="mat-content">
        <span className="mat-monogram" aria-hidden="true">
          ✳
        </span>
        <strong>
          {labels[variant][0]}
          <br />
          {labels[variant][1]}
        </strong>
        <span className="mat-tagline">
          {variant === 'stage'
            ? 'A SUA IDENTIDADE EM CENA'
            : 'A SUA IDENTIDADE COMEÇA AQUI'}
        </span>
      </div>
    </div>
  )
}
