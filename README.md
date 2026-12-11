# Tapetes & Tal

Site institucional e comercial da Tapetes & Tal, fabricante de tapetes e capachos personalizados em Feira de Santana, Bahia. Atende projetos para lojas, empresas, condomínios, músicos e artistas.

## Desenvolvimento

```sh
pnpm install
pnpm dev
```

O Vite utiliza a porta 5173. Configure `.env.local` com as variáveis de `.env.example`. Nunca adicione valores de credenciais ao repositório.

```sh
pnpm lint
pnpm test
pnpm build
pnpm preview
```

O build executa TypeScript, gera os arquivos estáticos e pré-renderiza a página em `dist/index.html`. O navegador hidrata esse HTML com React. A pasta temporária `.prerender` é removida automaticamente. Na Vercel, configure o build para executar o script `build` e a saída estática como `dist`. A pasta `api` da raiz também precisa estar no projeto para que o envio de e-mails funcione. Hospedar somente os arquivos estáticos não executa a API.

## Estrutura

- `src/sections`: apresentação, materiais, aplicações, processo, história, FAQ e contato.
- `src/components/brandMat.tsx`: ilustrações de personalização; não são fotografias de projetos entregues.
- `src/components/modalContent.tsx`: solicitação de orçamento via API própria e Resend.
- `api/contact.ts`, `server/contact.ts`: endpoint de envio, validação e integração Resend.
- `src/emails/quote.ts`: template HTML e versão em texto usados pela API e pela prévia.
- `teste-email/index.html`, `src/emailPreview.tsx`: página de prévia em `/teste-email/`.
- `src/helpers/schema.ts`: validação dos contatos e medidas em centímetros.
- `src/lib/site.ts`: contato do WhatsApp e perguntas frequentes.
- `src/components/analytics.tsx`: Clarity e Vercel Analytics, carregados em produção após autorização.
- `src/index.css`: layout, estados interativos, animações e responsividade; cores originais preservadas.
- `index.html`: metadados, canonical, verificação do Google e dados estruturados.
- `public/robots.txt`, `public/sitemap.xml`: rastreamento e descoberta da página principal.
- `public/social-cover.png`: imagem de compartilhamento de 1200 × 630 px.
- `scripts/prerender.mjs`, `src/entry-server.tsx`: geração de HTML no build.

## Orçamento

O valor-base existente de **R$ 710,00/m²** foi preservado. Comprimento × largura (cm) ÷ 10.000 determina a área. O valor é uma estimativa; personalização, prazo e entrega precisam ser confirmados pela equipe.

O formulário envia os dados para `POST /api/contact`. O servidor valida os campos e recalcula a estimativa antes de enviar pelo Resend. O destinatário é fixo em `adrielgama@gmail.com`; o cliente não pode alterá-lo. O e-mail do solicitante é usado no `reply_to`, e os botões do template permitem responder por e-mail ou WhatsApp.

Configure somente no servidor, em `.env.local` e nas variáveis do projeto Vercel:

```dotenv
RESEND_API_KEY=re_sua_chave
RESEND_FROM_EMAIL=Tapetes & Tal <orcamentos@tapetesetal.com.br>
SITE_URL=https://www.tapetesetal.com.br
```

O remetente acima é uma sugestão: use um endereço de domínio verificado na sua conta Resend. Uma chave com permissão de envio é suficiente. Não use prefixo `VITE_` para a chave. As antigas variáveis `VITE_EMAILJS_*` podem ser removidas após a configuração.

`pnpm dev` e `pnpm preview` disponibilizam a mesma lógica da API pelo middleware local. Reinicie o servidor ao editar variáveis de ambiente.

O endpoint aceita apenas POST JSON com campos conhecidos, origem permitida, corpo de até 16 KB e campo antispam vazio. Respostas não expõem credenciais ou detalhes internos do Resend. Novas tentativas com os mesmos dados preservam a chave de idempotência; o servidor recalcula preço e destinatário. O honeypot e a verificação de origem são proteções básicas; em produção, acompanhe o volume e use limites na plataforma de hospedagem se necessário.

### Prévia do e-mail

Abra `http://localhost:5173/teste-email/`. A página permite alternar entre exemplos de loja, músico e solicitação sem mensagem, além da visualização estreita. A prévia utiliza o mesmo renderizador do envio, dados fictícios e **não envia mensagens**. A rota está marcada como `noindex` e não faz parte do sitemap.

### Testes

`pnpm test` verifica cálculo no servidor, destinatário fixo, `reply_to`, limites, rejeição de dados inválidos, idempotência, tratamento de falhas e escape de HTML. O transporte Resend é simulado; o teste não dispara e-mails reais.

## Publicação e SEO

A URL canônica é `https://www.tapetesetal.com.br/`. Se o domínio mudar, atualize o canonical, os metadados sociais, os IDs e URLs do JSON-LD, o sitemap e o robots.txt em conjunto.

Após publicar:

1. Confirme a propriedade no Google Search Console usando a verificação já presente no HTML.
2. Envie `https://www.tapetesetal.com.br/sitemap.xml`.
3. Use a inspeção de URL para solicitar indexação da página principal.
4. Confira os dados estruturados e a imagem de compartilhamento na URL pública.
5. Faça um envio real de orçamento, com dados autorizados, e confirme o recebimento pela equipe.

A configuração Vercel aplica cache longo somente aos assets com hash. Além da home, há `/teste-email/` e a função `/api/contact`. URLs inexistentes devem retornar 404, em vez de repetir a home.

Consulte [MANUTENCAO.md](./MANUTENCAO.md) para o diagnóstico e os pontos de acompanhamento.
