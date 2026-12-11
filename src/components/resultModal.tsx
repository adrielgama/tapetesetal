import useResultStore from '@/helpers/useResultStore'
import useStore from '@/helpers/useStore'
import { ArrowUpRight, X } from 'lucide-react'

import { DialogContent, DialogDescription, DialogTitle } from './ui/dialog'

export const ResultModal = () => {
  const { setModalOpen } = useStore()
  const { result, setResult, dimensions } = useResultStore()
  const whatsappUrl =
    'https://wa.me/5575991181035?text=' +
    encodeURIComponent(
      `Olá! Vim pelo site e simulei um tapete de ${dimensions.height} cm × ${dimensions.width} cm. O valor estimado foi ${result}. Gostaria de confirmar os detalhes e a personalização.`
    )
  return (
    <DialogContent className="quote-dialog bg-white">
      <button
        type="button"
        className="dialog-close"
        aria-label="Fechar resumo"
        onClick={() => setModalOpen(false)}
      >
        <X size={20} />
      </button>
      <div>
        <p className="quote-eyebrow">PRIMEIRO PASSO DADO.</p>
        <DialogTitle className="quote-title">
          Sua ideia já tem uma estimativa.
        </DialogTitle>
        <DialogDescription className="text-xs leading-relaxed">
          Recebemos os dados do seu projeto. Vamos alinhar os próximos detalhes?
        </DialogDescription>
      </div>
      <div className="quote-result">
        <p>
          {dimensions.height} cm × {dimensions.width} cm
        </p>
        <strong>{result}</strong>
        <span>Valor estimado · sujeito à confirmação</span>
      </div>
      <p className="text-xs leading-relaxed text-gray-600">
        Personalização, material, prazo e condições de entrega serão confirmados
        por nossa equipe.
      </p>
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="action-button"
      >
        Continuar pelo WhatsApp <ArrowUpRight size={18} />
      </a>
      <button
        type="button"
        className="text-link justify-center py-2"
        onClick={() => setResult('')}
      >
        Simular outro tamanho
      </button>
    </DialogContent>
  )
}
