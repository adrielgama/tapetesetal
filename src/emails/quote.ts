import { formatCurrency } from '../helpers/formatCurrency.js'
import type { FormData } from '../helpers/schema.js'
import { calculateQuote } from '../lib/quote.js'

export function escapeHtml(value: string) {
  return value.replace(
    /[&<>"']/g,
    (character) =>
      ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[
        character
      ]!
  )
}

export function renderQuoteEmail(data: FormData, reference: string) {
  const quote = calculateQuote(Number(data.height), Number(data.width))
  const price = formatCurrency(quote.estimatedPrice)
  const area = quote.area.toLocaleString('pt-BR', { maximumFractionDigits: 4 })
  const phone = data.phone.replace(/\D/g, '')
  const phoneLabel =
    phone.length === 11
      ? `(${phone.slice(0, 2)}) ${phone.slice(2, 7)}-${phone.slice(7)}`
      : `(${phone.slice(0, 2)}) ${phone.slice(2, 6)}-${phone.slice(6)}`
  const message = data.message?.trim() || 'O cliente não incluiu uma mensagem.'
  const name = escapeHtml(data.name)
  const subject = `Novo orçamento · ${data.name.replace(/[\r\n]/g, ' ')} · ${price}`
  const whatsapp = `https://wa.me/55${phone}?text=${encodeURIComponent(`Olá, ${data.name}! Recebi seu pedido na Tapetes & Tal. Vamos conversar sobre seu tapete de ${quote.height} × ${quote.width} cm?`)}`
  const reply = `mailto:${encodeURIComponent(data.email)}?subject=${encodeURIComponent('Seu tapete personalizado — Tapetes & Tal')}`
  const html = `<!doctype html>
<html lang="pt-BR" xmlns="http://www.w3.org/1999/xhtml"><head><meta charset="UTF-8" /><meta name="viewport" content="width=device-width, initial-scale=1.0" /><meta name="color-scheme" content="light" /><meta name="supported-color-schemes" content="light" /><title>Novo orçamento — Tapetes &amp; Tal</title>
<style>body,table,td,a{-webkit-text-size-adjust:100%;-ms-text-size-adjust:100%}table,td{mso-table-lspace:0;mso-table-rspace:0}table{border-collapse:collapse}a{color:#ac521d}@media only screen and (max-width:620px){.outer{padding:16px 8px!important}.content{padding:28px 22px!important}.header{padding:23px 22px!important}.email-title{font-size:31px!important;line-height:1.12!important}.price{font-size:38px!important}.detail-cell{display:block!important;width:100%!important;padding:0 0 22px!important}.action-cell{display:block!important;width:100%!important;padding:0 0 12px!important}.action-link{display:block!important;text-align:center!important}.footer{padding:24px 22px!important}.reference{font-size:9px!important}}</style></head>
<body style="margin:0;padding:0;background-color:#f2f3f1;font-family:Arial,Helvetica,sans-serif;color:#1a0501;">
<div style="display:none;font-size:1px;line-height:1px;color:#f2f3f1;max-height:0;max-width:0;opacity:0;overflow:hidden;mso-hide:all;">${name} solicitou um tapete de ${quote.height} × ${quote.width} cm. Estimativa: ${price}.</div>
<table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background-color:#f2f3f1;"><tr><td align="center" class="outer" style="padding:36px 16px;">
<!--[if mso]><table role="presentation" width="600"><tr><td><![endif]-->
<table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="width:100%;max-width:600px;background-color:#ffffff;">
<tr><td height="5" style="height:5px;background-color:#f7941d;font-size:0;line-height:0;">&nbsp;</td></tr>
<tr><td class="header" style="padding:29px 36px;background-color:#38444a;"><table role="presentation" width="100%"><tr><td style="font-size:19px;font-weight:800;letter-spacing:-0.7px;color:#ffffff;">TAPETES <span style="color:#f7941d;">&amp;</span> TAL<span style="display:block;font-size:8px;font-weight:400;letter-spacing:2px;color:#d6dbdc;margin-top:7px;">SUA MARCA. DESDE O PRIMEIRO PASSO.</span></td><td align="right" style="width:100px;vertical-align:top;"><span style="font-size:9px;letter-spacing:1px;color:#f7941d;">NOVO PROJETO</span><span class="reference" style="display:block;font-size:10px;color:#d6dbdc;margin-top:7px;">#${escapeHtml(reference)}</span></td></tr></table></td></tr>
<tr><td class="content" style="padding:36px 36px 0;"><p style="margin:0 0 17px;font-size:10px;letter-spacing:1.8px;font-weight:bold;color:#ac521d;">CONTATO PELO SITE</p><h1 class="email-title" style="margin:0 0 19px;font-size:40px;line-height:1.08;letter-spacing:-1.7px;font-weight:500;color:#1a0501;">Uma nova ideia<br />acabou de chegar.</h1><p style="margin:0;font-size:15px;line-height:1.85;color:#62686b;"><strong style="color:#1a0501;">${name}</strong> deu o primeiro passo para criar um tapete personalizado. Os detalhes para começar a conversa estão aqui.</p></td></tr>
<tr><td class="content" style="padding:28px 36px 0;"><table role="presentation" width="100%" style="background-color:#f6f6f4;border-top:3px solid #f7941d;"><tr><td style="padding:26px 25px;"><p style="margin:0 0 10px;font-size:10px;font-weight:bold;letter-spacing:1.5px;color:#62686b;">VALOR ESTIMADO DO PROJETO</p><p class="price" style="margin:0 0 10px;font-size:44px;line-height:1.15;letter-spacing:-1.7px;color:#1a0501;">${price}</p><p style="margin:0;font-size:12px;line-height:1.8;color:#62686b;">${quote.height} cm × ${quote.width} cm <span style="color:#a3a7a5;">&nbsp;/&nbsp;</span> ${area} m²</p></td></tr></table><p style="margin:12px 0 0;font-size:11px;line-height:1.8;color:#727775;">Estimativa do simulador. Personalização, material, prazo e entrega precisam ser confirmados com o cliente.</p></td></tr>
<tr><td class="content" style="padding:30px 36px 5px;"><p style="margin:0 0 23px;font-size:10px;letter-spacing:1.5px;font-weight:bold;color:#ac521d;">01 — QUEM ESTÁ DO OUTRO LADO</p><table role="presentation" width="100%"><tr><td class="detail-cell" width="50%" style="vertical-align:top;padding:0 18px 24px 0;"><p style="margin:0 0 7px;font-size:11px;color:#727775;">Nome</p><p style="margin:0;font-size:15px;line-height:1.6;color:#1a0501;overflow-wrap:anywhere;word-break:break-word;">${name}</p></td><td class="detail-cell" width="50%" style="vertical-align:top;padding:0 0 24px;"><p style="margin:0 0 7px;font-size:11px;color:#727775;">WhatsApp</p><a href="${escapeHtml(whatsapp)}" style="font-size:15px;line-height:1.6;text-decoration:none;color:#1a0501;">${phoneLabel}</a></td></tr><tr><td colspan="2" style="padding:0 0 25px;"><p style="margin:0 0 7px;font-size:11px;color:#727775;">E-mail</p><a href="${escapeHtml(reply)}" style="font-size:15px;line-height:1.6;text-decoration:none;color:#1a0501;overflow-wrap:anywhere;word-break:break-all;">${escapeHtml(data.email)}</a></td></tr></table><div style="height:1px;background-color:#e6e7e7;font-size:0;line-height:0;">&nbsp;</div></td></tr>
<tr><td class="content" style="padding:25px 36px 0;"><p style="margin:0 0 16px;font-size:10px;letter-spacing:1.5px;font-weight:bold;color:#ac521d;">02 — A IDEIA DO CLIENTE</p><p style="margin:0;font-size:15px;line-height:1.9;color:#38444a;overflow-wrap:anywhere;word-break:break-word;">${escapeHtml(message).replace(/\r?\n/g, '<br />')}</p></td></tr>
<tr><td class="content" style="padding:30px 36px 32px;"><table role="presentation" width="100%"><tr><td class="action-cell" width="56%" style="padding:0 12px 0 0;vertical-align:top;"><table role="presentation" width="100%"><tr><td align="center" bgcolor="#f7941d" style="border-radius:3px;mso-padding-alt:16px 15px;"><a class="action-link" href="${escapeHtml(whatsapp)}" style="display:block;padding:16px 15px;font-size:13px;font-weight:bold;text-decoration:none;line-height:1.4;color:#1a0501;">Conversar no WhatsApp &#8599;</a></td></tr></table></td><td class="action-cell" width="44%" style="vertical-align:top;"><table role="presentation" width="100%"><tr><td align="center" style="border:1px solid #d6dbdc;border-radius:3px;mso-padding-alt:15px 12px;"><a class="action-link" href="${escapeHtml(reply)}" style="display:block;padding:15px 12px;font-size:13px;font-weight:bold;text-decoration:none;line-height:1.4;color:#38444a;">Responder por e-mail</a></td></tr></table></td></tr></table><p style="margin:17px 0 0;font-size:11px;line-height:1.8;color:#727775;">Você também pode usar o botão “Responder” do seu e-mail: a resposta será direcionada ao cliente.</p></td></tr>
<tr><td class="footer" style="padding:25px 36px;background-color:#f6f6f4;border-top:1px solid #e6e7e7;"><p style="margin:0 0 8px;font-size:12px;line-height:1.7;color:#38444a;">Feito com técnica. <strong>Finalizado com cuidado.</strong></p><p style="margin:0;font-size:10px;line-height:1.9;color:#727775;">Tapetes &amp; Tal · Desde 1996 · Feira de Santana, Bahia<br />Solicitação recebida pelo formulário de <a href="https://www.tapetesetal.com.br/" style="color:#727775;text-decoration:underline;">tapetesetal.com.br</a></p></td></tr>
</table><!--[if mso]></td></tr></table><![endif]-->
<p style="margin:20px 0 0;font-size:10px;line-height:1.8;color:#727775;">Notificação de atendimento · Dados enviados pelo próprio cliente.</p>
</td></tr></table></body></html>`
  const text = `NOVO ORÇAMENTO — TAPETES & TAL\nReferência: ${reference}\n\nNome: ${data.name}\nE-mail: ${data.email}\nWhatsApp: ${phoneLabel}\n\nComprimento: ${quote.height} cm\nLargura: ${quote.width} cm\nÁrea: ${area} m²\nValor estimado: ${price}\n\nMensagem:\n${message}\n\nConversar no WhatsApp: ${whatsapp}\nResponder por e-mail: ${data.email}\n\nEstimativa sujeita à confirmação de personalização, material, prazo e entrega.\nSolicitação pelo site https://www.tapetesetal.com.br/`
  return { subject, html, text, quote }
}
