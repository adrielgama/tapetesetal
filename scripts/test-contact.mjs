import assert from 'node:assert/strict'
import { test } from 'node:test'
import { createServer } from 'vite'

const vite = await createServer({
  configFile: false,
  server: { middlewareMode: true },
  appType: 'custom',
})
const { handleContactRequest, MAX_BODY_BYTES } =
  await vite.ssrLoadModule('/server/contact.ts')
const { renderQuoteEmail } = await vite.ssrLoadModule('/src/emails/quote.ts')
const input = {
  name: 'Cliente de Teste',
  email: 'cliente@example.com',
  phone: '(75) 99999-0000',
  height: '60',
  width: '200',
  message: 'Uma ideia\ncom duas linhas.',
  submissionId: '12345678-1234-4123-8123-123456789abc',
  website: '',
}
const env = {
  RESEND_API_KEY: 're_mock_not_a_real_key',
  RESEND_FROM_EMAIL: 'Tapetes & Tal <orcamentos@example.com>',
  NODE_ENV: 'production',
}
const request = (payload = input, headers = {}) =>
  new Request('https://www.tapetesetal.com.br/api/contact', {
    method: 'POST',
    headers: {
      Origin: 'https://www.tapetesetal.com.br',
      'Content-Type': 'application/json',
      ...headers,
    },
    body: JSON.stringify(payload),
  })
const neverSend = async () => {
  assert.fail('Provider must not be called.')
}

try {
  await test('valid request sends fixed recipient, reply-to and the server-calculated estimate', async () => {
    let mail
    let key
    const response = await handleContactRequest(
      request(),
      env,
      async (url, options) => {
        assert.equal(url, 'https://api.resend.com/emails')
        mail = JSON.parse(options.body)
        key = options.headers['Idempotency-Key']
        return Response.json({ id: 'mock_delivery_id' })
      }
    )
    assert.equal(response.status, 200)
    const body = await response.json()
    assert.equal(body.estimatedPrice, 852)
    assert.deepEqual(body.dimensions, { height: 60, width: 200 })
    assert.deepEqual(mail.to, ['adrielgama@gmail.com'])
    assert.equal(mail.reply_to, input.email)
    assert.equal(mail.from, env.RESEND_FROM_EMAIL)
    assert.match(mail.html, /Uma ideia<br \/>com duas linhas/)
    assert.match(mail.text, /Área: 1,2 m²/)
    assert.match(key, /^tapetes-quote\/12345678-/)
    assert.equal(JSON.stringify(body).includes(env.RESEND_API_KEY), false)
  })
  await test('recipient and price cannot be supplied by the client', async () => {
    assert.equal(
      (
        await handleContactRequest(
          request({ ...input, to: 'attacker@example.com', result: 1 }),
          env,
          neverSend
        )
      ).status,
      400
    )
  })
  await test('zero dimensions, invalid contacts, filled honeypot and invalid JSON are rejected', async () => {
    for (const changes of [
      { height: '0' },
      { width: '-10' },
      { width: '1.5' },
      { phone: 'abc' },
      { email: 'invalid' },
      { website: 'https://spam.example.com' },
      { submissionId: 'invalid' },
    ]) {
      assert.equal(
        (
          await handleContactRequest(
            request({ ...input, ...changes }),
            env,
            neverSend
          )
        ).status,
        400
      )
    }
    const invalid = new Request('https://www.tapetesetal.com.br/api/contact', {
      method: 'POST',
      headers: {
        Origin: 'https://www.tapetesetal.com.br',
        'Content-Type': 'application/json',
      },
      body: '{',
    })
    assert.equal(
      (await handleContactRequest(invalid, env, neverSend)).status,
      400
    )
  })
  await test('method, origin, content type and body size are enforced', async () => {
    assert.equal(
      (
        await handleContactRequest(
          new Request('https://www.tapetesetal.com.br/api/contact'),
          env,
          neverSend
        )
      ).status,
      405
    )
    assert.equal(
      (
        await handleContactRequest(
          request(input, { Origin: 'https://other.example.com' }),
          env,
          neverSend
        )
      ).status,
      403
    )
    assert.equal(
      (
        await handleContactRequest(
          request(input, { 'Content-Type': 'text/plain' }),
          env,
          neverSend
        )
      ).status,
      415
    )
    assert.equal(
      (
        await handleContactRequest(
          request({ ...input, message: 'x'.repeat(MAX_BODY_BYTES) }),
          env,
          neverSend
        )
      ).status,
      413
    )
  })
  await test('retry keeps the same idempotency key; edited data gets a different key', async () => {
    const keys = []
    const provider = async (_url, options) => {
      keys.push(options.headers['Idempotency-Key'])
      return Response.json({ id: 'same_delivery' })
    }
    await handleContactRequest(request(), env, provider)
    await handleContactRequest(request(), env, provider)
    await handleContactRequest(
      request({ ...input, width: '100' }),
      env,
      provider
    )
    assert.equal(keys[0], keys[1])
    assert.notEqual(keys[0], keys[2])
  })
  await test('missing configuration and provider failures never return success or reveal credentials', async () => {
    const responses = [
      await handleContactRequest(request(), {}, neverSend),
      await handleContactRequest(request(), env, async () =>
        Response.json({ message: env.RESEND_API_KEY }, { status: 403 })
      ),
      await handleContactRequest(request(), env, async () =>
        Response.json({}, { status: 429 })
      ),
      await handleContactRequest(request(), env, async () => {
        throw new Error(env.RESEND_API_KEY)
      }),
      await handleContactRequest(request(), env, async () => Response.json({})),
    ]
    assert.deepEqual(
      responses.map((r) => r.status),
      [503, 502, 429, 502, 502]
    )
    for (const response of responses)
      assert.equal((await response.text()).includes(env.RESEND_API_KEY), false)
  })
  await test('template escapes user HTML and supports missing messages and long names', () => {
    const email = renderQuoteEmail(
      {
        ...input,
        name: '<img src=x onerror=alert(1)>',
        message: '<script>alert(1)</script>',
      },
      'EXAMPLE'
    )
    assert.equal(email.html.includes('<script>'), false)
    assert.equal(email.html.includes('<img src=x'), false)
    assert.match(email.html, /&lt;script&gt;/)
    assert.match(
      renderQuoteEmail({ ...input, message: '' }, 'EXAMPLE').html,
      /O cliente não incluiu uma mensagem/
    )
    assert.equal(
      renderQuoteEmail({ ...input, name: 'A'.repeat(100) }, 'EXAMPLE').quote
        .estimatedPrice,
      852
    )
  })
} finally {
  await vite.close()
}
