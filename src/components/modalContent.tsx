import { useRef, useState } from 'react'
import { FormData, formSchema } from '@/helpers/schema'
import useResultStore from '@/helpers/useResultStore'
import useStore from '@/helpers/useStore'
import { zodResolver } from '@hookform/resolvers/zod'
import { ArrowUpRight, Loader2, X } from 'lucide-react'
import { useForm } from 'react-hook-form'
import { toast } from 'sonner'

import { submitQuote } from '@/lib/contact'
import { WHATSAPP_URL } from '@/lib/site'

import { DialogContent, DialogDescription, DialogTitle } from './ui/dialog'
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from './ui/form'
import { Input } from './ui/input'
import { InputMask } from './ui/input-mask'
import { Textarea } from './ui/textarea'

export const ModalContent = () => {
  const { setModalOpen } = useStore()
  const { setResult, setDimensions } = useResultStore()
  const [loading, setLoading] = useState(false)
  const websiteRef = useRef<HTMLInputElement>(null)
  const attemptRef = useRef<{ fingerprint: string; id: string } | null>(null)
  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    mode: 'onTouched',
    defaultValues: {
      name: '',
      email: '',
      phone: '',
      height: '',
      width: '',
      message: '',
    },
  })
  const onSubmit = async (data: FormData) => {
    const fingerprint = JSON.stringify(data)
    if (attemptRef.current?.fingerprint !== fingerprint) {
      attemptRef.current = { fingerprint, id: crypto.randomUUID() }
    }
    setLoading(true)
    try {
      const response = await submitQuote(
        data,
        attemptRef.current.id,
        websiteRef.current?.value || ''
      )
      setDimensions(response.dimensions)
      setResult(response.formattedPrice)
    } catch (error) {
      toast.error('Não foi possível enviar seu orçamento.', {
        description:
          error instanceof Error &&
          error.name !== 'AbortError' &&
          !(error instanceof SyntaxError) &&
          !(error instanceof TypeError)
            ? error.message
            : 'Não foi possível confirmar o envio. Seus dados foram mantidos; tente novamente ou fale pelo WhatsApp.',
      })
    } finally {
      setLoading(false)
    }
  }
  return (
    <DialogContent
      className="quote-dialog bg-white"
      onInteractOutside={(e) => {
        if (loading) e.preventDefault()
      }}
      onEscapeKeyDown={(e) => {
        if (loading) e.preventDefault()
      }}
    >
      <button
        type="button"
        className="dialog-close"
        aria-label="Fechar orçamento"
        disabled={loading}
        onClick={() => setModalOpen(false)}
      >
        <X size={20} />
      </button>
      <div>
        <p className="quote-eyebrow">O SEU PROJETO COMEÇA AQUI.</p>
        <DialogTitle className="quote-title">
          Vamos criar o seu tapete?
        </DialogTitle>
        <DialogDescription className="text-xs leading-relaxed">
          Informe as medidas e seus contatos para receber uma estimativa. Nossa
          equipe confirma os detalhes com você.
        </DialogDescription>
      </div>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} noValidate>
          <div className="contact-trap" aria-hidden="true">
            <label htmlFor="contact-website">Website</label>
            <input
              id="contact-website"
              name="website"
              type="text"
              ref={websiteRef}
              tabIndex={-1}
              autoComplete="off"
            />
          </div>
          <FormField
            control={form.control}
            name="name"
            render={({ field }) => (
              <FormItem className="form-space">
                <FormLabel>Seu nome</FormLabel>
                <FormControl>
                  <Input
                    {...field}
                    placeholder="Como podemos chamar você?"
                    autoComplete="name"
                    maxLength={100}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="email"
            render={({ field }) => (
              <FormItem className="form-space">
                <FormLabel>E-mail</FormLabel>
                <FormControl>
                  <Input
                    {...field}
                    type="email"
                    placeholder="voce@empresa.com.br"
                    autoComplete="email"
                    maxLength={200}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="phone"
            render={({ field }) => (
              <FormItem className="form-space">
                <FormLabel>WhatsApp com DDD</FormLabel>
                <FormControl>
                  <InputMask
                    {...field}
                    type="tel"
                    mask="phone"
                    placeholder="(75) 99999-9999"
                    autoComplete="tel"
                    onChange={(value) => field.onChange(value)}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <div className="form-row">
            {(['height', 'width'] as const).map((name) => (
              <FormField
                key={name}
                control={form.control}
                name={name}
                render={({ field }) => (
                  <FormItem className="form-space">
                    <FormLabel>
                      {name === 'height' ? 'Comprimento' : 'Largura'} (cm)
                    </FormLabel>
                    <FormControl>
                      <Input
                        {...field}
                        type="number"
                        inputMode="numeric"
                        min="1"
                        max="10000"
                        step="1"
                        placeholder={name === 'height' ? 'Ex.: 60' : 'Ex.: 100'}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            ))}
          </div>
          <FormField
            control={form.control}
            name="message"
            render={({ field }) => (
              <FormItem className="form-space">
                <FormLabel>
                  Conte sua ideia{' '}
                  <span className="font-normal text-gray-500">(opcional)</span>
                </FormLabel>
                <FormControl>
                  <Textarea
                    {...field}
                    placeholder="Onde será usado? Como você imagina a personalização?"
                    maxLength={500}
                    rows={2}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <p className="quote-note">
            Ao simular, seus dados serão enviados por e-mail à Tapetes & Tal
            exclusivamente para atendimento e elaboração do orçamento. O valor é
            estimado e sujeito à confirmação da equipe.
          </p>
          <button type="submit" className="action-button" disabled={loading}>
            {loading ? (
              <>
                <Loader2 size={17} className="animate-spin" /> Enviando...
              </>
            ) : (
              <>
                Simular meu orçamento <ArrowUpRight size={17} />
              </>
            )}
          </button>
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="text-link mt-4 w-full justify-center"
          >
            Prefere conversar? Fale pelo WhatsApp ↗
          </a>
        </form>
      </Form>
    </DialogContent>
  )
}
