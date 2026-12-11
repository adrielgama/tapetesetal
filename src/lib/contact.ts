import { z } from 'zod'

import type { FormData } from '../helpers/schema'

const responseSchema = z.object({
  success: z.literal(true),
  estimatedPrice: z.number().finite().nonnegative(),
  formattedPrice: z.string().min(1),
  dimensions: z.object({
    height: z.number().positive(),
    width: z.number().positive(),
  }),
})

export async function submitQuote(
  data: FormData,
  submissionId: string,
  website: string
) {
  const controller = new AbortController()
  const timeout = setTimeout(() => controller.abort(), 20000)
  try {
    const response = await fetch('/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...data, submissionId, website }),
      signal: controller.signal,
    })
    const body: unknown = await response.json().catch(() => null)
    if (!response.ok) {
      const message =
        body &&
        typeof body === 'object' &&
        'error' in body &&
        typeof body.error === 'string'
          ? body.error
          : 'Tente novamente ou fale pelo WhatsApp.'
      throw new Error(message)
    }
    const result = responseSchema.safeParse(body)
    if (!result.success)
      throw new Error(
        'Não foi possível confirmar o envio. Tente novamente ou fale pelo WhatsApp.'
      )
    return result.data
  } finally {
    clearTimeout(timeout)
  }
}
