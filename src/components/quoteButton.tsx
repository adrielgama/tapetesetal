import useStore from '@/helpers/useStore'
import { ArrowUpRight } from 'lucide-react'

export function QuoteButton({
  children = 'Solicitar orçamento',
  className = '',
  onClick,
}: {
  children?: React.ReactNode
  className?: string
  onClick?: () => void
}) {
  return (
    <button
      type="button"
      aria-haspopup="dialog"
      className={`action-button ${className}`}
      onClick={() => {
        onClick?.()
        useStore.getState().setModalOpen(true)
      }}
    >
      {children}
      <ArrowUpRight size={18} aria-hidden="true" />
    </button>
  )
}
