import { createHash } from 'node:crypto'
import { z } from 'zod'

import { renderQuoteEmail } from '../src/emails/quote.js'
import { formatCurrency } from '../src/helpers/formatCurrency.js'
import { formSchema } from '../src/helpers/schema.js'

export const CONTACT_RECIPIENT = 'adrielgama@gmail.com'
export const MAX_BODY_BYTES = 16 * 1024
const requestSchema = formSchema
  .extend({
    submissionId: z.string().uuid(),
    website: z.string().max(200).optional(),
  })
  .strict()

export interface ContactEnvironment {
  RESEND_API_KEY?: string
  RESEND_FROM_EMAIL?: string
  SITE_URL?: string
  VERCEL_URL?: string
  VERCEL_BRANCH_URL?: string
  NODE_ENV?: string
}

function json(
  status: number,
  body: Record<string, unknown>,
  extraHeaders?: Record<string, string>
) {
  return Response.json(body, {
    status,
    headers: {
      'Cache-Control': 'no-store',
      'X-Content-Type-Options': 'nosniff',
      ...extraHeaders,
    },
  })
}

function validOrigin(request: Request, env: ContactEnvironment) {
  const origins = new Set([
    'https://www.tapetesetal.com.br',
    'https://tapetesetal.com.br',
  ])
  for (const url of [
    env.SITE_URL,
    env.VERCEL_URL && `https://${env.VERCEL_URL}`,
    env.VERCEL_BRANCH_URL && `https://${env.VERCEL_BRANCH_URL}`,
  ]) {
    if (url) {
      try {
        origins.add(new URL(url).origin)
      } catch {
        /* Ignore malformed environment URLs. */
      }
    }
  }
  const url = new URL(request.url)
  if (
    env.NODE_ENV !== 'production' &&
    ['localhost', '127.0.0.1', '[::1]'].includes(url.hostname)
  )
    origins.add(url.origin)
  return origins.has(request.headers.get('origin') || '')
}

async function readBody(request: Request) {
  if (Number(request.headers.get('content-length') || 0) > MAX_BODY_BYTES)
    return null
  const reader = request.body?.getReader()
  if (!reader) return ''
  const chunks: Uint8Array[] = []
  let size = 0
  try {
    for (
      let chunk = await reader.read();
      !chunk.done;
      chunk = await reader.read()
    ) {
      const value = chunk.value
      size += value.byteLength
      if (size > MAX_BODY_BYTES) {
        await reader.cancel()
        return null
      }
      chunks.push(value)
    }
  } finally {
    reader.releaseLock()
  }
  return Buffer.concat(chunks).toString('utf8')
}

export async function handleContactRequest(
  request: Request,
  env: ContactEnvironment,
  send: typeof fetch = fetch
) {
  if (request.method !== 'POST')
    return json(
      405,
      { error: 'Use POST para solicitar um orçamento.' },
      { Allow: 'POST' }
    )
  if (!validOrigin(request, env))
    return json(403, { error: 'Origem não autorizada.' })
  if (
    request.headers.get('content-type')?.split(';')[0].trim().toLowerCase() !==
    'application/json'
  )
    return json(415, { error: 'Envie os dados em JSON.' })
  let payload: unknown
  try {
    const body = await readBody(request)
    if (body === null) return json(413, { error: 'Solicitação muito grande.' })
    payload = JSON.parse(body)
  } catch {
    return json(400, { error: 'Não foi possível ler os dados do formulário.' })
  }
  const parsed = requestSchema.safeParse(payload)
  if (!parsed.success)
    return json(400, { error: 'Revise os dados e as medidas do formulário.' })
  const { submissionId, website, ...data } = parsed.data
  if (website)
    return json(400, { error: 'Não foi possível validar a solicitação.' })
  const key = env.RESEND_API_KEY?.trim()
  const from = env.RESEND_FROM_EMAIL?.trim()
  if (!key || !from || /[\r\n]/.test(from)) {
    console.error('[contact] Missing or invalid Resend server configuration.')
    return json(503, {
      error:
        'O orçamento por e-mail está temporariamente indisponível. Fale conosco pelo WhatsApp.',
    })
  }
  const email = renderQuoteEmail(data, submissionId.slice(0, 8).toUpperCase())
  const digest = createHash('sha256')
    .update(JSON.stringify(data))
    .digest('hex')
    .slice(0, 24)
  try {
    const response = await send('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${key}`,
        'Content-Type': 'application/json',
        'Idempotency-Key': `tapetes-quote/${submissionId}/${digest}`,
      },
      body: JSON.stringify({
        from,
        to: [CONTACT_RECIPIENT],
        reply_to: data.email,
        subject: email.subject,
        html: email.html,
        text: email.text,
        tags: [{ name: 'source', value: 'website_quote' }],
      }),
      signal: AbortSignal.timeout(10000),
    })
    if (!response.ok) {
      console.error('[contact] Resend rejected the send.', {
        status: response.status,
      })
      return json(
        response.status === 429 ? 429 : 502,
        {
          error:
            response.status === 429
              ? 'Muitas solicitações no momento. Aguarde um pouco e tente novamente.'
              : 'Não foi possível enviar o orçamento. Tente novamente ou fale pelo WhatsApp.',
        },
        response.status === 429 ? { 'Retry-After': '60' } : undefined
      )
    }
    const delivery: unknown = await response.json()
    if (
      !delivery ||
      typeof delivery !== 'object' ||
      !('id' in delivery) ||
      typeof delivery.id !== 'string' ||
      !delivery.id
    )
      throw new Error('Invalid provider response')
    return json(200, {
      success: true,
      estimatedPrice: email.quote.estimatedPrice,
      formattedPrice: formatCurrency(email.quote.estimatedPrice),
      dimensions: { height: email.quote.height, width: email.quote.width },
    })
  } catch {
    console.error('[contact] Resend request failed or timed out.')
    return json(502, {
      error:
        'Não foi possível confirmar o envio. Tente novamente; seus dados foram mantidos.',
    })
  }
}
