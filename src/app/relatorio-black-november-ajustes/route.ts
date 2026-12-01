// Antes e depois do relatório de fechamento da Black November. Com senha (lembrada no navegador, mesma chave do índice).
import { RELATORIO_BLACK_NOVEMBER_AJUSTES_HTML } from '@/lib/relatorio-black-november-ajustes'
import { comFavicon } from '@/lib/favicon-html'

export async function GET() {
  return new Response(comFavicon(RELATORIO_BLACK_NOVEMBER_AJUSTES_HTML), {
    headers: {
      'Content-Type': 'text/html; charset=utf-8',
      'X-Robots-Tag': 'noindex, nofollow',
    },
  })
}
