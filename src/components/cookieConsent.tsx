import { useEffect, useState } from 'react'
import { X } from 'lucide-react'

import { CONSENT_KEY, hasAnalyticsConsent, saveConsent } from '@/lib/consent'
import { getCookie } from '@/lib/cookies'

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from './ui/dialog'

export default function CookieConsent() {
  const [visible, setVisible] = useState(false)
  const [details, setDetails] = useState(false)
  useEffect(() => {
    try {
      setVisible(
        !localStorage.getItem(CONSENT_KEY) && !getCookie('cookieConsentTeT')
      )
    } catch {
      setVisible(true)
    }
    const open = () => setDetails(true)
    window.addEventListener('open-privacy', open)
    return () => window.removeEventListener('open-privacy', open)
  }, [])
  const choose = (accepted: boolean) => {
    saveConsent(accepted)
    setVisible(false)
    setDetails(false)
  }
  return (
    <>
      {visible && (
        <aside
          className="cookie-notice"
          aria-label="Preferências de privacidade"
        >
          <div>
            <strong>Sua privacidade importa.</strong>
            <p>
              Usamos cookies opcionais para entender a navegação. Você escolhe.
            </p>
          </div>
          <div className="cookie-actions">
            <button
              type="button"
              onClick={() => setDetails(true)}
              className="cookie-details"
            >
              Saiba mais
            </button>
            <button type="button" onClick={() => choose(false)}>
              Só essenciais
            </button>
            <button
              type="button"
              className="cookie-accept"
              onClick={() => choose(true)}
            >
              Aceitar
            </button>
          </div>
        </aside>
      )}
      <Dialog open={details} onOpenChange={setDetails}>
        <DialogContent className="privacy-dialog bg-white">
          <button
            type="button"
            className="dialog-close"
            aria-label="Fechar privacidade"
            onClick={() => setDetails(false)}
          >
            <X size={20} />
          </button>
          <DialogTitle>Privacidade e cookies</DialogTitle>
          <DialogDescription>
            Como tratamos as informações durante sua visita.
          </DialogDescription>
          <div className="privacy-copy">
            <h3>Dados do orçamento</h3>
            <p>
              Ao enviar o formulário, seu nome, e-mail, telefone, medidas e
              mensagem são encaminhados à Tapetes & Tal pelo EmailJS para
              atendimento e elaboração do orçamento. Você pode solicitar
              informações ou a exclusão dos seus dados em
              contato.tapetesetal@gmail.com.
            </p>
            <h3>Navegação e preferências</h3>
            <p>
              Salvamos sua escolha de cookies neste navegador. Com sua
              autorização, Microsoft Clarity e Vercel Analytics são ativados
              para medir o uso do site e melhorar a experiência. O mapa do
              Google é carregado apenas quando solicitado. Links para WhatsApp e
              Instagram abrem serviços externos com suas próprias políticas.
            </p>
            <p>
              Preferência atual:{' '}
              {hasAnalyticsConsent()
                ? 'cookies de análise autorizados'
                : 'somente essenciais'}
              .
            </p>
          </div>
          <div className="cookie-actions">
            <button type="button" onClick={() => choose(false)}>
              Só essenciais
            </button>
            <button
              type="button"
              className="cookie-accept"
              onClick={() => choose(true)}
            >
              Aceitar análise
            </button>
          </div>
        </DialogContent>
      </Dialog>
    </>
  )
}
