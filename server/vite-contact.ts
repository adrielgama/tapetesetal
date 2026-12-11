import type { IncomingMessage, ServerResponse } from 'node:http'
import type { Plugin } from 'vite'

import {
  handleContactRequest,
  MAX_BODY_BYTES,
  type ContactEnvironment,
} from './contact.js'

export function contactApiPlugin(env: ContactEnvironment): Plugin {
  const middleware = async (
    incoming: IncomingMessage,
    outgoing: ServerResponse,
    next: () => void
  ) => {
    if (incoming.url?.split('?')[0] !== '/api/contact') return next()
    try {
      const headers = new Headers()
      for (const [name, value] of Object.entries(incoming.headers)) {
        if (Array.isArray(value))
          value.forEach((item) => headers.append(name, item))
        else if (value !== undefined) headers.set(name, value)
      }
      const chunks: Buffer[] = []
      let size = 0
      for await (const chunk of incoming) {
        const bytes = Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk)
        size += bytes.byteLength
        if (size > MAX_BODY_BYTES) {
          outgoing.writeHead(413, {
            'Content-Type': 'application/json',
            'Cache-Control': 'no-store',
          })
          outgoing.end(JSON.stringify({ error: 'Solicitação muito grande.' }))
          return
        }
        chunks.push(bytes)
      }
      const method = incoming.method || 'GET'
      const request = new Request(
        `http://${incoming.headers.host || 'localhost:5173'}/api/contact`,
        {
          method,
          headers,
          body: ['GET', 'HEAD'].includes(method)
            ? undefined
            : Buffer.concat(chunks).toString('utf8'),
        }
      )
      const response = await handleContactRequest(request, {
        ...env,
        NODE_ENV: 'development',
      })
      outgoing.writeHead(response.status, Object.fromEntries(response.headers))
      outgoing.end(await response.text())
    } catch {
      console.error('[contact] Local API middleware failed.')
      if (!outgoing.headersSent)
        outgoing.writeHead(500, {
          'Content-Type': 'application/json',
          'Cache-Control': 'no-store',
        })
      outgoing.end(
        JSON.stringify({ error: 'Não foi possível processar o orçamento.' })
      )
    }
  }
  return {
    name: 'tapetes-contact-api',
    configureServer(server) {
      server.middlewares.use(middleware)
    },
    configurePreviewServer(server) {
      server.middlewares.use(middleware)
    },
  }
}
