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
pnpm build
pnpm preview
```

O build executa TypeScript, gera os arquivos estáticos e pré-renderiza a página em `dist/index.html`. O navegador hidrata esse HTML com React. A pasta temporária `.prerender` é removida automaticamente. Publique **a pasta `dist`**, sem pular a etapa final do build.

## Estrutura

- `src/sections`: apresentação, materiais, aplicações, processo, história, FAQ e contato.
- `src/components/brandMat.tsx`: ilustrações de personalização; não são fotografias de projetos entregues.
- `src/components/modalContent.tsx`: solicitação de orçamento via EmailJS.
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

O formulário envia os dados ao EmailJS, exibe a estimativa após o envio e oferece continuidade pelo WhatsApp. Falhas mantêm o formulário aberto e os dados preenchidos. Não há envio automático ao abrir o simulador.

As variáveis `VITE_EMAILJS_USERID`, `VITE_EMAILJS_SERVICEID` e `VITE_EMAILJS_TEMPLATEID` são identificadores públicos do cliente EmailJS. Restrinja os domínios autorizados no painel do serviço. Mudanças no template devem preservar os campos `name`, `email`, `phone`, `height`, `width`, `message` e `result`.

## Publicação e SEO

A URL canônica é `https://www.tapetesetal.com.br/`. Se o domínio mudar, atualize o canonical, os metadados sociais, os IDs e URLs do JSON-LD, o sitemap e o robots.txt em conjunto.

Após publicar:

1. Confirme a propriedade no Google Search Console usando a verificação já presente no HTML.
2. Envie `https://www.tapetesetal.com.br/sitemap.xml`.
3. Use a inspeção de URL para solicitar indexação da página principal.
4. Confira os dados estruturados e a imagem de compartilhamento na URL pública.
5. Faça um envio real de orçamento, com dados autorizados, e confirme o recebimento pela equipe.

A configuração Vercel aplica cache longo somente aos assets com hash. Não há rotas internas além de âncoras; URLs inexistentes devem retornar 404, em vez de repetir a home.

Consulte [MANUTENCAO.md](./MANUTENCAO.md) para o diagnóstico e os pontos de acompanhamento.
