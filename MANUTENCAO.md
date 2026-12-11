# Revisão do projeto — 11/12/2026

## Diagnóstico e alterações

| Área             | Situação encontrada                                                              | Alteração implementada                                                                           |
| ---------------- | -------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| Posicionamento   | Mensagem genérica e pouco destaque à personalização                              | Comunicação centrada na marca do cliente, com aplicações comerciais, corporativas e artísticas   |
| Design           | Seções repetitivas, pouca hierarquia e tipografia com baixo contraste            | Composição editorial, prévias de tapetes, material em destaque e hierarquia de conteúdo          |
| Identidade       | Paleta laranja, marrom, cinza e branco                                           | Paleta preservada, incluindo o laranja principal `#f7941d`                                       |
| Conversão        | CTA concentrado no cabeçalho e orçamento visualmente pouco desenvolvido          | CTAs ao longo da página, simulador redesenhado e acesso contextual ao WhatsApp                   |
| Orçamento        | Modal sem fechamento explícito, estado incompleto e resultado fechado após envio | Controle de abertura centralizado, botão de fechar, resultado no mesmo fluxo, erros recuperáveis |
| Formulário       | Campos sem rótulos visíveis e medidas aceitando zero                             | Rótulos, autocomplete, mensagens de erro e validação de dimensões positivas                      |
| SEO              | Descrição duplicada, vários H1, ausência de canonical, sitemap e robots          | Metadados revisados, H1 único, canonical, sitemap, robots e dados estruturados do negócio        |
| Renderização     | Conteúdo dependente da execução de JavaScript                                    | HTML completo gerado no build, com hidratação React e conteúdo de todas as aplicações            |
| Compartilhamento | Imagens sociais com URLs relativas                                               | Imagem 1200 × 630 e URLs absolutas para Open Graph e Twitter                                     |
| Movimento        | Carrossel automático e botão com movimento contínuo                              | Entradas por rolagem, transições de aplicações e microinterações; respeito a movimento reduzido  |
| Privacidade      | Analytics iniciado antes da escolha; banner sem recusa                           | Escolha de cookies, conteúdo de privacidade e analytics condicionado à autorização               |
| Mapa             | Iframe de terceiros presente no carregamento da página                           | Carregamento sob demanda                                                                         |
| Manutenção       | ESLint referenciava configurações ausentes nas dependências                      | Configuração baseada nos plugins já instalados; remoção de opções inválidas do Prettier          |
| Hospedagem       | Rewrite genérico retornava a home em qualquer caminho                            | Removido o rewrite desnecessário; cache de assets com hash e headers básicos                     |

## Verificações realizadas

- `pnpm build`: TypeScript, bundle e pré-renderização concluídos.
- `pnpm lint`: sem erros ou avisos.
- HTML de produção: H1 único, token do Google correto, canonical, JSON-LD válido, FAQ, três painéis de aplicações, referências de imagens/scripts e sitemap conferidos.
- Navegador: desktop e telas móveis, menu que fecha ao navegar, troca de aplicações, FAQ e validação de formulário.
- Build de produção servido temporariamente pelo servidor local existente: hidratação, abertura/fechamento de modal e troca de aplicações sem erros ou avisos no console.
- Nenhum envio real de orçamento foi disparado durante a revisão.

## Pontos de acompanhamento

1. **Portfólio real:** o acervo existente contém fotos de materiais, sem projetos personalizados concluídos. As prévias estão identificadas como ilustrações. Fotos autorizadas de lojas e palcos atendidos são a próxima melhoria de conteúdo com maior potencial comercial.
2. **Dependências:** a consulta `pnpm audit --prod` falhou por indisponibilidade de acesso ao registro npm. Não foi possível concluir auditoria de vulnerabilidades nem validar atualizações. React 18 e Vite 5 continuam nas versões instaladas; realizar atualização em etapa com acesso ao registro e validação das integrações.
3. **Fonte:** o arquivo Inter atual tem aproximadamente 788 KB. Uma versão WOFF2 com os caracteres usados no português pode reduzir o carregamento. Não foi adicionada uma fonte externa.
4. **Orçamento:** confirmar que o valor-base de R$ 710,00/m² continua comercialmente válido. O preço foi preservado, sem mudança de regra comercial.
5. **Dados do negócio:** endereço, telefone, CNPJ, ano de fundação e contagens foram aproveitados do projeto anterior. Manter esses dados alinhados ao cadastro público da empresa.
6. **Search Console:** após publicação, confirmar propriedade, enviar o sitemap e acompanhar impressões, cliques e termos de pesquisa. Metadados e pré-renderização não garantem posições nas buscas.
7. **Entrega:** prazo, condições de frete e área atendida devem ser publicados quando houver informações confirmadas. Nenhuma política comercial foi inventada.
8. **Medição:** acompanhar orçamentos recebidos e conversões no WhatsApp; qualquer instrumentação adicional deve respeitar a escolha de cookies.

## Referências técnicas

- [Google: fundamentos de SEO com JavaScript](https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics)
- [Google: URLs canônicas](https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls)
- [Google: sitemaps](https://developers.google.com/search/docs/crawling-indexing/sitemaps/overview)

## Prioridade móvel

Após a confirmação de que a maior parte dos acessos acontece no celular, a experiência móvel recebeu uma revisão específica:

- Textos principais entre 14 e 15 px e campos de formulário com 16 px.
- Barra inferior de atendimento com WhatsApp e orçamento, botões de 52 px e espaçamento para a área segura do aparelho.
- Botões de fechar e menu com área de toque mínima de 44 × 44 px; links de ação com pelo menos 44 px de altura.
- Abas de aplicações distribuídas em três colunas, com rótulos legíveis e sem necessidade de rolagem lateral.
- Explicação e CTA das aplicações antes da ilustração no celular.
- Formulário como painel inferior com rolagem interna, sem abertura automática do teclado.
- Aviso de cookies posicionado acima da barra de atendimento e com controles maiores.
- Validação no navegador em larguras de 320, 390 e 430 px: sem transbordamento horizontal; abertura do orçamento, validação de campos, menu e troca de aplicações conferidos.

A checagem foi realizada em viewport de navegador. Teclado virtual e comportamento específico do Safari devem ser acompanhados também em aparelhos reais.

## Ajustes de interação e e-mail

- Legendas das aplicações separadas da área transformada dos tapetes, com espaçamento que considera a inclinação da ilustração.
- FAQ com estado exclusivo: abrir uma pergunta fecha a anterior; clicar na pergunta aberta recolhe a resposta. Expansão e recolhimento animados, preservando a preferência por movimento reduzido.
- EmailJS substituído por `POST /api/contact` integrado à API Resend.
- Destinatário fixo: `adrielgama@gmail.com`; respostas direcionadas ao solicitante por `reply_to`.
- Template responsivo compartilhado com a prévia `/teste-email/`, incluindo contatos, medidas, área, estimativa e mensagem.
- Validação e cálculo no servidor, limite de corpo, origem permitida, honeypot, timeout e idempotência. Nenhuma chave incluída no bundle público.
- Testes automatizados com transporte simulado: nenhum e-mail real enviado. O envio real depende de configurar `RESEND_API_KEY` e `RESEND_FROM_EMAIL` no servidor.
